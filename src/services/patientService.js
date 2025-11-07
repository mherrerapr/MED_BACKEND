// Patient service — wraps repository calls with validation and error mapping

const patientRepository = require('../repositories/patientRepository');

// list all patients
async function getAllPatients() {
  return await patientRepository.findAll();
}

// fetch single patient by id
async function getPatientById(id) {
  const patient = await patientRepository.findById(id);
  if (!patient) throw { status: 404, message: 'Patient not found' };
  return patient;
}

// create new patient — checks unique email constraint
async function createPatient(data) {
  const exists = await patientRepository.findByEmail(data.email);
  if (exists) throw { status: 400, message: 'Email already in use' };
  return await patientRepository.create(data);
}

// update patient data
async function updatePatient(id, data) {
  const patient = await patientRepository.update(id, data);
  if (!patient) throw { status: 404, message: 'Patient not found' };
  return patient;
}

// delete patient by id
async function deletePatient(id) {
  const deleted = await patientRepository.delete(id);
  if (!deleted) throw { status: 404, message: 'Patient not found' };
}

module.exports = {
  getAllPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient
};
