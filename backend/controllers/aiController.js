const Student = require("../models/student");
const Alert = require("../models/Alert");
const evaluateRisk = require("../ai/riskEngine");

exports.evaluateStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // AI Evaluation
    const { riskScore, riskLevel } = evaluateRisk(student);

    student.riskScore = riskScore;
    student.riskLevel = riskLevel;
    await student.save();

    // 🔔 AUTO ALERT TRIGGER
    if (riskLevel === "Concern" || riskLevel === "Critical") {
      await Alert.create({
        student: student._id,
        riskLevel,
        riskScore,
        notifyParent: riskLevel === "Critical"
      });
    }

    res.json({
      message: "AI evaluation complete",
      riskScore,
      riskLevel
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

