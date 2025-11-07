// Appointment repository — handles all DB I/O for appointments

const { Op } = require('sequelize');
const Appointment = require('../models/appointmentModel');
const Provider = require('../models/providerModel');
const Patient  = require('../models/patientModel');

// Normalize HH:mm or HH:mm:ss input
function hhmmss(v) {
  if (!v) return v;
  return /^\d{2}:\d{2}$/.test(v) ? v + ':00' : v;
}

// -------- QUERIES --------

// Single record with joins
async function getAppointmentById(id) {
  return Appointment.findByPk(id, {
    include: [
      { model: Provider, as: 'provider' },
      { model: Patient,  as: 'patient' },
    ],
  });
}

// All by provider
async function getAppointmentsByProvider(provider_id) {
  return Appointment.findAll({
    where: { provider_id },
    include: [{ model: Patient, as: 'patient' }],
    order: [['date', 'ASC'], ['start_time', 'ASC']],
  });
}

// All by patient
async function getAppointmentsByPatient(patient_id) {
  return Appointment.findAll({
    where: { patient_id },
    include: [{ model: Provider, as: 'provider' }],
    order: [['date', 'ASC'], ['start_time', 'ASC']],
  });
}

// Generic paginated query
async function findByFilters({ patient_id, provider_id, date, status, page = 1, limit = 10 }) {
  const where = {};
  if (patient_id)  where.patient_id  = patient_id;
  if (provider_id) where.provider_id = provider_id;
  if (date)        where.date        = date;
  if (status)      where.status      = status;

  const offset = (Number(page) - 1) * Number(limit);

  const { rows, count } = await Appointment.findAndCountAll({
    where,
    include: [
      { model: Patient,  as: 'patient' },
      { model: Provider, as: 'provider' },
    ],
    order: [['date', 'ASC'], ['start_time', 'ASC']],
    offset,
    limit: Number(limit),
  });

  return { data: rows, meta: { page: Number(page), limit: Number(limit), total: count } };
}

// -------- WRITE --------

// Insert
async function createAppointment(data) {
  const created = await Appointment.create({
    provider_id: data.provider_id,
    patient_id:  data.patient_id,
    date:        data.date,
    start_time:  hhmmss(data.start_time),
    end_time:    hhmmss(data.end_time),
    reason:      data.reason ?? null,
    status:      data.status ?? 'scheduled',
  });
  return getAppointmentById(created.id);
}

// Update basic fields
async function update(id, data) {
  const a = await Appointment.findByPk(id);
  if (!a) return null;
  await a.update({
    reason: data.reason ?? a.reason,
    status: data.status ?? a.status,
  });
  return getAppointmentById(id);
}

// Move date/time
async function reschedule(id, { date, start_time, end_time, provider_id }) {
  const a = await Appointment.findByPk(id);
  if (!a) return null;
  await a.update({
    date,
    start_time: hhmmss(start_time),
    end_time:   hhmmss(end_time),
    provider_id: provider_id ?? a.provider_id,
  });
  return getAppointmentById(id);
}

// Status-only update
async function updateStatus(id, status) {
  const a = await Appointment.findByPk(id);
  if (!a) return null;
  await a.update({ status });
  return getAppointmentById(id);
}

// Check-in / Check-out helpers
async function setCheckIn(id) {
  const a = await Appointment.findByPk(id);
  if (!a) return null;
  const next = a.status === 'scheduled' ? 'checked_in' : a.status;
  await a.update({ check_in_at: new Date(), status: next });
  return getAppointmentById(id);
}

async function setCheckOut(id) {
  const a = await Appointment.findByPk(id);
  if (!a) return null;
  const next = a.status === 'checked_in' ? 'completed' : a.status;
  await a.update({ check_out_at: new Date(), status: next });
  return getAppointmentById(id);
}

// Hard delete
async function _delete(id) {
  const a = await Appointment.findByPk(id);
  if (!a) return false;
  await a.destroy();
  return true;
}

// -------- VALIDATION UTILS --------

// Check overlapping time slots for provider
async function hasOverlap({ provider_id, date, start_time, end_time, exclude_id }) {
  const where = { provider_id, date };
  if (exclude_id) where.id = { [Op.ne]: exclude_id };

  const start = hhmmss(start_time);
  const end   = hhmmss(end_time);

  const count = await Appointment.count({
    where: {
      ...where,
      [Op.and]: [
        { start_time: { [Op.lt]: end } },
        { end_time:   { [Op.gt]: start } },
      ],
    },
  });
  return count > 0;
}

module.exports = {
  // queries
  getAppointmentById,
  getAppointmentsByProvider,
  getAppointmentsByPatient,
  findByFilters,

  // writes
  createAppointment,
  update,
  reschedule,
  updateStatus,
  setCheckIn,
  setCheckOut,
  delete: _delete,

  // utils
  hasOverlap,

  // legacy compat
  findAll: async () => Appointment.findAll({
    include: [{ model: Provider, as: 'provider' }, { model: Patient, as: 'patient' }],
    order: [['date', 'ASC'], ['start_time', 'ASC']],
  }),
  findByProviderId: getAppointmentsByProvider,
  findByPatientId:  getAppointmentsByPatient,
  deleteById:       _delete,
};
