// Controller for patient entity
// Handles requests and delegates business logic to patientService

const patientService = require('../services/patientService');

// GET /patients
async function listPatients(req, res) {
  try {
    const patients = await patientService.getAllPatients();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// GET /patients/:id
async function getPatient(req, res) {
  try {
    const patient = await patientService.getPatientById(req.params.id);
    res.json(patient);
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
}

// POST /patients
async function createPatient(req, res) {
  try {
    const patient = await patientService.createPatient(req.body);
    res.status(201).json(patient);
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
}

// PUT /patients/:id
async function updatePatient(req, res) {
  try {
    const patient = await patientService.updatePatient(req.params.id, req.body);
    res.json(patient);
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
}

// DELETE /patients/:id
async function deletePatient(req, res) {
  try {
    await patientService.deletePatient(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
}

module.exports = {
  listPatients,
  getPatient,
  createPatient,
  updatePatient,
  deletePatient,
};
