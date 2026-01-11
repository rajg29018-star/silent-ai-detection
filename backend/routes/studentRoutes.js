const express = require("express");
const router = express.Router();

const {
  createStudent,
  getStudents,
  getStudentStats
} = require("../controllers/studentController");

// CREATE student
router.post("/", createStudent);

// GET all students
router.get("/", getStudents);

// KPI stats
router.get("/stats", getStudentStats);

module.exports = router;



