// API route aggregator — centralizes all module routers

const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const patientRoutes = require('./patientRoutes');
const appointmentsRoutes = require('./appointmentsRoutes');
const providersRoutes = require('./providersRoutes');

// route mapping
router.use('/auth',         authRoutes);
router.use('/patients',     patientRoutes);
router.use('/appointments', appointmentsRoutes);
router.use('/providers',    providersRoutes);

module.exports = router;
