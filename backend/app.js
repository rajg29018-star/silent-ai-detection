const express = require('express');
const cookieParser = require('cookie-parser');

const adminRoutes = require('./routes/adminRoutes');
const studentRoutes = require('./routes/studentRoutes');
const engagementRoutes = require('./routes/engagementRoutes');

const app = express();

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const cors = require('cors');

app.use(cors({
  origin: "http://127.0.0.1:5500",   // abhi learning ke liye
  credentials: true
}));


// routes
app.use('/api/admin', adminRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/engagement', engagementRoutes);

// test route
app.get('/', (req, res) => {
  res.send('Silent Student AI Backend Running');
});

module.exports = app;
