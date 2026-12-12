const mongoose = require("mongoose");
const Doctor = require("../models/doctor");

// GET /api/doctors — Get all available doctors
const getAllDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.find({ isAvailable: true });
        res.status(200).json({
            success: true,
            count: doctors.length,
            data: doctors,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Server error while fetching doctors",
            error: err.message,
        });
    }
};

// GET /api/doctors/search?specialty=Cardiology&location=New York
// Specialty and location filters work together
const searchDoctors = async (req, res) => {
    try {
        const { specialty, location } = req.query;
        const filter = { isAvailable: true };

        if (specialty) filter.specialty = { $regex: specialty, $options: "i" };
        if (location) filter.location = { $regex: location, $options: "i" };

        const doctors = await Doctor.find(filter);
        res.status(200).json({
            success: true,
            count: doctors.length,
            data: doctors,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Server error while searching doctors",
            error: err.message,
        });
    }
};

// GET /api/doctors/:id — Get a doctor by MongoDB ID
const getDoctorById = async (req, res) => {
    try {
        const { id } = req.params;

        // Handle invalid MongoDB IDs
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid doctor ID",
            });
        }

        const doctor = await Doctor.findById(id);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        res.status(200).json({
            success: true,
            data: doctor,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Server error while fetching doctor",
            error: err.message,
        });
    }
};

module.exports = { getAllDoctors, getDoctorById, searchDoctors };
