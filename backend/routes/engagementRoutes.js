const express = require("express");
const router = express.Router();
const { saveEngagement } = require("../controllers/engagementController");

router.post("/", saveEngagement);

module.exports = router;
