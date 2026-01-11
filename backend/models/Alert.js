const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },
  riskLevel: String,
  riskScore: Number,

  notifyAdmin: {
    type: Boolean,
    default: true
  },

  notifyParent: {
    type: Boolean,
    default: false
  },

  status: {
    type: String,
    enum: ["Pending", "Notified"],
    default: "Pending"
  }
}, { timestamps: true });

module.exports = mongoose.model("Alert", alertSchema);
