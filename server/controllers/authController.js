const Patient = require("../models/patient");
const jwt = require("jsonwebtoken");

// POST /api/auth/register
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide name, email, and password",
            });
        }

        // Check if email already exists
        const existingPatient = await Patient.findOne({ email });
        if (existingPatient) {
            return res.status(400).json({
                success: false,
                message: "Email already registered",
            });
        }

        // Create patient (password will be hashed by pre-save hook)
        const patient = await Patient.create({ name, email, password });

        // Generate token
        const token = patient.getAuthToken();

        res.status(201).json({
            success: true,
            message: "Patient registered successfully",
            token,
            patient: {
                id: patient._id,
                name: patient.name,
                email: patient.email,
                isPatient: patient.isPatient,
            },
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Server error during registration",
            error: err.message,
        });
    }
};

// POST /api/auth/login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }

        // Find patient by email
        const patient = await Patient.findOne({ email });
        if (!patient) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials",
            });
        }

        // Compare password
        const isMatch = await patient.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials",
            });
        }

        // Generate token
        const token = patient.getAuthToken();

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            patient: {
                id: patient._id,
                name: patient.name,
                email: patient.email,
                isPatient: patient.isPatient,
            },
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Server error during login",
            error: err.message,
        });
    }
};

module.exports = { register, login };
