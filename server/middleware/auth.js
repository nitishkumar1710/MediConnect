const Patient = require("../models/patient");
const jwt = require("jsonwebtoken");

// Protect patient routes with JWT authentication
const authMiddleware = async (req, res, next) => {
    try {
        const token = req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Access denied. No token provided.",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || "default_secret_key");

        // Check if it's a patient token
        if (decoded.role !== "patient") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Invalid token type.",
            });
        }

        const patient = await Patient.findById(decoded.id);
        if (!patient) {
            return res.status(401).json({
                success: false,
                message: "Patient not found. Invalid token.",
            });
        }

        req.patient = patient;
        next();
    } catch (err) {
        res.status(401).json({
            success: false,
            message: "Invalid or expired token",
        });
    }
};

module.exports = authMiddleware;
