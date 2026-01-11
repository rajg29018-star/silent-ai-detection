const Student = require("../models/student");

// ✅ CREATE STUDENT
exports.createStudent = async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();

    res.status(201).json({
      message: "Student created successfully",
      student
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create student",
      error: error.message
    });
  }
};

// ✅ GET ALL STUDENTS
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ KPI STATS
exports.getStudentStats = async (req, res) => {
  try {
    const total = await Student.countDocuments();
    const watch = await Student.countDocuments({ riskLevel: "Watch" });
    const concern = await Student.countDocuments({ riskLevel: "Concern" });

    res.json({
      totalStudents: total,
      lowEngagement: watch,
      criticalAttention: concern,
      actionsPending: concern
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};




