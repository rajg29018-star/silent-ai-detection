const express = require("express");
const router = express.Router();
const { evaluateStudent } = require("../controllers/aiController");

router.post("/evaluate/:id", evaluateStudent);

module.exports = router;
