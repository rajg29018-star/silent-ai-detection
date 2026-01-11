const express = require("express");
const router = express.Router();

const {
  adminSignup,
  adminLogin,
  assignCounselor,
  notifyParent
} = require("../controllers/adminController");

const Alert = require("../models/Alert");

// ================= AUTH =================
router.post("/signup", adminSignup);
router.post("/login", adminLogin);

// ================= ACTIONS =================
router.post("/assign-counselor", assignCounselor);
router.post("/notify-parent", notifyParent);

// ================= 🔔 AUTO ALERTS (NEW) =================
router.get("/alerts", async (req, res) => {
  try {
    const alerts = await Alert.find()
      .populate("student", "name className riskLevel")
      .sort({ createdAt: -1 });

    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;


