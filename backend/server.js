const express = require("express");
const cors = require("cors");
require("dotenv").config();
const path = require("path");

const connectDB = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// STATIC FRONTEND
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/api/admin", require("./routes/adminRoutes"));



app.use("/api/students", require("./routes/studentRoutes"));

app.use("/api/ai", require("./routes/aiRoutes"));

connectDB();

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

