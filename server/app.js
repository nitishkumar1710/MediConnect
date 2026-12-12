const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Doctor API routes
const doctorRouter = require("./routes/doctorRoutes");

// Auth API routes
const authRouter = require("./routes/authRoutes");

// Appointment API routes
const appointmentRouter = require("./routes/appointmentRoutes");

// Mount routes
app.use("/api/doctors", doctorRouter);
app.use("/api/auth", authRouter);
app.use("/api/appointments", appointmentRouter);

// Test API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "MediConnect API is running!"
    });
});

module.exports = app;