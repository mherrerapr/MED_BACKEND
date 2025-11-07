// Patient service — core business logic for patient CRUD

const Patient = require('../models/patientModel');

// -------- READ --------
async function findAll() {
  return Patient.findAll({
    attributes: { exclude: ['password'] },
  });
}

async function findById(id) {
  return Patient.findByPk(id, {
    attributes: { exclude: ['password'] },
  });
}

async function findByEmail(email) {
  return Patient.findOne({ where: { email } });
}

// -------- CREATE --------
async function create(data) {
  const accessPortal = data.access_portal === true;

  // enforce password if portal access is requested
  if (accessPortal && !data.password) {
    const err = new Error('Password is required when access_portal is true');
    err.code = 400;
    throw err;
  }

  const newPatient = await Patient.create({
    first_name:    data.first_name,
    last_name:     data.last_name,
    email:         data.email,
    password:      data.password ?? null,
    phone:         data.phone ?? null,
    address:       data.address,
    is_active:     data.is_active ?? true,
    is_exitus:     data.is_exitus ?? false,
    date_of_birth: data.date_of_birth ?? null,
    record_status: data.record_status ?? 'open',
    access_portal: accessPortal,
  });

  const out = newPatient.toJSON();
  delete out.password;
  return out;
}

// -------- UPDATE --------
async function update(id, data) {
  const p = await Patient.findByPk(id);
  if (!p) return null;

  const wantsAccess = data.access_portal !== undefined ? !!data.access_portal : p.access_portal;
  const nextPassword = data.password !== undefined ? data.password : p.password;

  if (wantsAccess && !nextPassword) {
    const err = new Error('Password is required when access_portal is true');
    err.code = 400;
    throw err;
  }

  await p.update({
    first_name:    data.first_name ?? p.first_name,
    last_name:     data.last_name ?? p.last_name,
    email:         data.email ?? p.email,
    password:      data.password !== undefined ? data.password : p.password,
    phone:         data.phone !== undefined ? data.phone : p.phone,
    address:       data.address ?? p.address,
    is_active:     data.is_active !== undefined ? data.is_active : p.is_active,
    is_exitus:     data.is_exitus !== undefined ? data.is_exitus : p.is_exitus,
    date_of_birth: data.date_of_birth !== undefined ? data.date_of_birth : p.date_of_birth,
    record_status: data.record_status ?? p.record_status,
    access_portal: data.access_portal !== undefined ? !!data.access_portal : p.access_portal,
  });

  const out = p.toJSON();
  delete out.password;
  return out;
}

// -------- DELETE --------
async function deleteById(id) {
  const p = await Patient.findByPk(id);
  if (!p) return false;
  await p.destroy();
  return true;
}

module.exports = {
  findAll,
  findById,
  findByEmail,
  create,
  update,
  delete: deleteById,
};
