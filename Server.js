const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

const app = express();

// Connect to Database
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB Connected...'))
    .catch(err => console.log(err));

// Init Middleware
app.use(express.json()); // To accept JSON data in the body

// Define Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/evaluations', require('./routes/evaluationRoutes'));
app.use('/api/student', require('./routes/studentRoutes'));
// Add other routes for projects, submissions etc.

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));