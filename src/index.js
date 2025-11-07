// Load env vars and core modules
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./utils/db');

// Models
require('./models/patientModel');
require('./models/medicalNoteModel');

// Routes
const routes = require('./routes');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use('/api', routes);

// DB init
(async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected');
    await sequelize.sync();
    console.log('Database synced');
  } catch (err) {
    console.error('DB connection error', err);
  }
})();

module.exports = app;
