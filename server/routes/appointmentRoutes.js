const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth");
const {
    bookAppointment,
    getMyAppointments,
    cancelAppointment,
} = require("../controllers/appointmentController");

// All appointment routes require a logged-in patient.
router.use(authMiddleware);

// POST /api/appointments - Book an appointment
router.post("/", bookAppointment);

// GET /api/appointments/my - Get logged-in patient's appointments
// This is defined before any :id route.
router.get("/my", getMyAppointments);

// PATCH /api/appointments/:id/cancel - Cancel an appointment
router.patch("/:id/cancel", cancelAppointment);

module.exports = router;
