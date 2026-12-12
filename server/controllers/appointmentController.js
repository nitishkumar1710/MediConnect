const mongoose = require("mongoose");
const Appointment = require("../models/appointment");
const Doctor = require("../models/doctor");

// ---------- Helpers (kept simple for beginners) ----------

// "09:30" -> 570 (minutes since midnight)
const timeToMinutes = (time) => {
    const [hour, minute] = time.split(":").map(Number);
    return hour * 60 + minute;
};

// Accept "YYYY-MM-DD" and reject invalid dates such as "2026-02-30".
const parseDateOnly = (value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));

    if (
        date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day
    ) {
        return null;
    }

    return date;
};

const getWeekdayName = (date) => {
    return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][date.getUTCDay()];
};

// A start time is valid on the 30-minute grid and must allow the whole
// appointment to finish within one of the doctor's available ranges.
// For example, range "09:30-11:30" allows 09:30, 10:00, ..., 11:00.
const isValidStartTime = (requestedTime, availableSlots) => {
    const requestedMinutes = timeToMinutes(requestedTime);

    return availableSlots.some((slot) => {
        const [startText, endText] = slot.split("-");
        const startMinutes = timeToMinutes(startText);
        const endMinutes = timeToMinutes(endText);

        const isOn30MinuteGrid = (requestedMinutes - startMinutes) % 30 === 0;
        const appointmentEndsWithinRange = requestedMinutes + 30 <= endMinutes;

        return isOn30MinuteGrid && requestedMinutes >= startMinutes && appointmentEndsWithinRange;
    });
};

// ---------- POST /api/appointments ----------
const bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, time, reason } = req.body;

        // The patient always comes from the authenticated token.
        const patientId = req.patient._id;

        // 1) Required input
        if (!doctorId || !date || !time) {
            return res.status(400).json({
                success: false,
                message: "Please provide doctorId, date, and time",
            });
        }

        // 2) Doctor ID format + date/time formats
        if (!mongoose.Types.ObjectId.isValid(doctorId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid doctor ID",
            });
        }

        const appointmentDate = parseDateOnly(date);
        if (!appointmentDate) {
            return res.status(400).json({
                success: false,
                message: "Invalid date. Please use YYYY-MM-DD format",
            });
        }

        if (!/^\d{2}:\d{2}$/.test(time)) {
            return res.status(400).json({
                success: false,
                message: "Invalid time. Please use HH:MM format",
            });
        }

        const [hour, minute] = time.split(":").map(Number);
        if (hour > 23 || minute > 59) {
            return res.status(400).json({
                success: false,
                message: "Invalid time. Hours must be 00-23 and minutes 00-59",
            });
        }

        // 3) The appointment must be in the future.
        // Compare the requested date/time with the current local date/time.
        const requestedDateTime = new Date(appointmentDate);
        requestedDateTime.setHours(hour, minute, 0, 0);

        // If booking for today, the start time must also be in the future.
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const requestedDay = new Date(
            appointmentDate.getUTCFullYear(),
            appointmentDate.getUTCMonth(),
            appointmentDate.getUTCDate()
        );

        if (requestedDay < today || (requestedDay.getTime() === today.getTime() && requestedDateTime <= now)) {
            return res.status(400).json({
                success: false,
                message: "Appointment date and time must be in the future",
            });
        }

        // 4) Doctor must exist and be available
        const doctor = await Doctor.findById(doctorId);
        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        if (!doctor.isAvailable) {
            return res.status(400).json({
                success: false,
                message: "Doctor is not available for appointments",
            });
        }

        // 5) Doctor must work on this weekday
        const weekday = getWeekdayName(appointmentDate);
        if (!doctor.availableDays.includes(weekday)) {
            return res.status(400).json({
                success: false,
                message: `Doctor is not available on ${weekday}s`,
            });
        }

        // 6) Time must be a 30-minute start within one available range
        if (!isValidStartTime(time, doctor.availableSlots)) {
            return res.status(400).json({
                success: false,
                message: "Please choose a valid available time in 30-minute intervals: " + doctor.availableSlots.join(", "),
            });
        }

        // 7) Prevent double-booking the same doctor/time.
        // A pending or confirmed appointment blocks that start time.
        const existingAppointment = await Appointment.findOne({
            doctor: doctorId,
            date: appointmentDate,
            time,
            status: { $in: ["pending", "confirmed"] },
        });

        if (existingAppointment) {
            return res.status(409).json({
                success: false,
                message: "This time slot is already booked for this doctor",
            });
        }

        // 8) Create the appointment
        const appointment = await Appointment.create({
            patient: patientId,
            doctor: doctorId,
            date: appointmentDate,
            time,
            reason: reason || "",
            status: "pending",
        });

        const populatedAppointment = await Appointment.findById(appointment._id)
            .populate("doctor", "name specialty location consultationFee");

        return res.status(201).json({
            success: true,
            message: "Appointment booked successfully",
            data: populatedAppointment,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Server error while booking appointment",
            error: err.message,
        });
    }
};

// ---------- GET /api/appointments/my ----------
const getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ patient: req.patient._id })
            .populate("doctor", "name specialty location consultationFee")
            .sort({ date: 1, time: 1 });

        return res.status(200).json({
            success: true,
            count: appointments.length,
            data: appointments,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Server error while fetching appointments",
            error: err.message,
        });
    }
};

// ---------- PATCH /api/appointments/:id/cancel ----------
const cancelAppointment = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid appointment ID",
            });
        }

        const appointment = await Appointment.findById(id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found",
            });
        }

        // Patients can cancel only their own appointments.
        if (appointment.patient.toString() !== req.patient._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You can only cancel your own appointments",
            });
        }

        // Completed, rejected, and already-cancelled appointments cannot be cancelled again.
        if (["completed", "rejected", "cancelled"].includes(appointment.status)) {
            return res.status(400).json({
                success: false,
                message: `This appointment cannot be cancelled because it is already ${appointment.status}`,
            });
        }

        appointment.status = "cancelled";
        await appointment.save();

        const populatedAppointment = await Appointment.findById(appointment._id)
            .populate("doctor", "name specialty location consultationFee");

        return res.status(200).json({
            success: true,
            message: "Appointment cancelled successfully",
            data: populatedAppointment,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Server error while cancelling appointment",
            error: err.message,
        });
    }
};

module.exports = { bookAppointment, getMyAppointments, cancelAppointment };
