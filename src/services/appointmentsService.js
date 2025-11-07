// Appointment service — validation, orchestration and business logic

const appointmentsRepository = require('../repositories/appointmentsRepository');
const patientsRepository     = require('../repositories/patientRepository');
const providersRepository    = require('../repositories/providersRepository');

// shortcuts for typed errors
const BadRequest = (m) => Object.assign(new Error(m), { code: 400 });
const NotFound   = (m) => Object.assign(new Error(m), { code: 404 });

// core rule — ensure time range validity
function assertEndAfterStart(date, start_time, end_time) {
  if (!date || !start_time || !end_time) throw BadRequest('Fecha y horas requeridas');
  const s = new Date(`${date}T${start_time.length === 5 ? start_time + ':00' : start_time}`);
  const e = new Date(`${date}T${end_time.length === 5 ? end_time + ':00' : end_time}`);
  if (!(e > s)) throw BadRequest('end_time debe ser posterior a start_time');
}

module.exports = {
  // create new appointment — validates patient, provider and overlap
  async createAppointment(data) {
    const { patient_id, provider_id, date, start_time, end_time, reason, status } = data;

    const patient  = await patientsRepository.findById(patient_id);
    if (!patient) throw NotFound('Paciente no encontrado');

    const provider = await providersRepository.getProviderById(provider_id);
    if (!provider) throw NotFound('Proveedor no encontrado');

    assertEndAfterStart(date, start_time, end_time);

    const overlap = await appointmentsRepository.hasOverlap({ provider_id, date, start_time, end_time });
    if (overlap) throw BadRequest('El proveedor ya tiene una cita en ese rango');

    return await appointmentsRepository.createAppointment({
      patient_id, provider_id, date, start_time, end_time,
      reason: reason ?? null,
      status: status || 'scheduled'
    });
  },

  // query filters and pagination
  async listAppointments(q) {
    return await appointmentsRepository.findByFilters(q);
  },

  async getAppointmentsByPatient(patientId) {
    return await appointmentsRepository.getAppointmentsByPatient(patientId);
  },

  async getAppointmentsByProvider(providerId) {
    return await appointmentsRepository.getAppointmentsByProvider(providerId);
  },

  async getAppointmentById(id) {
    const appt = await appointmentsRepository.getAppointmentById(id);
    if (!appt) throw NotFound('Cita no encontrada');
    return appt;
  },

  // generic update
  async updateAppointment(id, partial) {
    const up = await appointmentsRepository.update(id, partial);
    if (!up) throw NotFound('Cita no encontrada o no actualizada');
    return up;
  },

  // reschedule flow — checks overlap + validates time range
  async rescheduleAppointment(id, { date, start_time, end_time, provider_id }) {
    const current = await appointmentsRepository.getAppointmentById(id);
    if (!current) throw NotFound('Cita no encontrada');

    const provId = provider_id ?? current.provider_id;
    assertEndAfterStart(date, start_time, end_time);

    const overlap = await appointmentsRepository.hasOverlap({
      provider_id: provId, date, start_time, end_time, exclude_id: id
    });
    if (overlap) throw BadRequest('El proveedor ya tiene otra cita en ese rango');

    const up = await appointmentsRepository.reschedule(id, { date, start_time, end_time, provider_id: provId });
    if (!up) throw BadRequest('No se pudo reagendar la cita');
    return up;
  },

  // direct status update
  async updateAppointmentStatus(id, status) {
    const allowed = ['scheduled','in_progress','completed','cancelled','no_show'];
    if (!allowed.includes(status)) throw BadRequest('Estado inválido');
    const up = await appointmentsRepository.updateStatus(id, status);
    if (!up) throw BadRequest('No se pudo actualizar la cita');
    return up;
  },

  // check-in/out hooks
  async checkInAppointment(id) {
    const up = await appointmentsRepository.setCheckIn(id);
    if (!up) throw BadRequest('Error al registrar el check-in');
    return up;
  },

  async checkOutAppointment(id) {
    const up = await appointmentsRepository.setCheckOut(id);
    if (!up) throw BadRequest('Error al registrar el check-out');
    return up;
  },

  // hard delete
  async deleteAppointment(id) {
    const ok = await appointmentsRepository.delete(id);
    if (!ok) throw NotFound('Cita no encontrada');
    return true;
  },
};
