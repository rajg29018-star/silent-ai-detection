const mongoose = require("mongoose");

const InterventionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },

    actionType: {
      type: String,
      enum: ["Counselor Assigned", "Parent Notified", "Emergency Escalation"],
      required: true
    },

    notes: {
      type: String
    },

    takenBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Intervention", InterventionSchema);
