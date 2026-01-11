const mongoose = require("mongoose");

const BehaviourSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },

    teacherNote: {
      type: String,
      required: true
    },

    peerInteraction: {
      type: String,
      enum: ["High", "Medium", "Low"],
      default: "Medium"
    },

    reportedBy: {
      type: String,
      default: "Class Teacher"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Behaviour", BehaviourSchema);
