const express = require("express");
const router = express.Router();
const { getAllDoctors, getDoctorById, searchDoctors } = require("../controllers/doctorController");

// GET /api/doctors - Get all available doctors
router.get("/", getAllDoctors);

// GET /api/doctors/search?specialty=Cardiology - Search doctors
router.get("/search", searchDoctors);

// GET /api/doctors/:id - Get a doctor by MongoDB ID
router.get("/:id", getDoctorById);

module.exports = router;
