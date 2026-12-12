const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
    {
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Patient",
            required: [true, "Patient is required"],
        },

        doctor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Doctor",
            required: [true, "Doctor is required"],
        },

        date: {
            type: Date,
            required: [true, "Appointment date is required"],
        },

        time: {
            type: String,
            required: [true, "Appointment time is required"],
            trim: true,
            validate: {
                validator: function (v) {
                    // 24-hour HH:MM, e.g. "09:00" or "14:30"
                    if (!/^\d{2}:\d{2}$/.test(v)) return false;
                    const [hour, minute] = v.split(":").map(Number);
                    return hour <= 23 && minute <= 59;
                },
                message: "Appointment time must be in HH:MM format",
            },
        },

        reason: {
            type: String,
            trim: true,
            default: "",
        },

        status: {
            type: String,
            enum: ["pending", "confirmed", "rejected", "cancelled", "completed"],
            default: "pending",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
