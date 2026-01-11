const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  className: String,
  studentMobile: String,
  parentMobile: String,
  hostel: Boolean,

  engagement: {
    quiz: Boolean,
    mood: Boolean,
    poll: Boolean
  },

  attendance: {
    percentage: Number,
    last7Days: String
  },

  behaviour: {
    teacherNote: String,        // normal | concern | critical
    peerInteraction: String    // good | low | isolated
  },

  // 🔥 AI OUTPUT
  riskScore: {
    type: Number,
    default: 0
  },

  riskLevel: {
    type: String,
    enum: ["Normal", "Watch", "Concern", "Critical"],
    default: "Normal"
  }

}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
