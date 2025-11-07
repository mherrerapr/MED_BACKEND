// Controller layer for Appointment endpoints
// Handles HTTP requests and delegates logic to the service layer

const appointmentsService = require('../services/appointmentsService');

module.exports = {
  // POST /appointments
  create: async (req, res) => {
    try {
      const data = await appointmentsService.createAppointment(req.body);
      return res.json(data);
    } catch (e) {
      return res.status(e.code || 400).json({ message: e.message });
    }
  },

  // GET /appointments
  list: async (req, res) => {
    try {
      const data = await appointmentsService.listAppointments(req.query);
      return res.json(data);
    } catch (e) {
      return res.status(e.code || 400).json({ message: e.message });
    }
  },

  // GET /appointments/provider/:id
  getByProvider: async (req, res) => {
    try {
      const data = await appointmentsService.getAppointmentsByProvider(req.params.id);
      return res.json(data);
    } catch (e) {
      return res.status(e.code || 400).json({ message: e.message });
    }
  },

  // GET /appointments/patient/:id
  getByPatient: async (req, res) => {
    try {
      const data = await appointmentsService.getAppointmentsByPatient(req.params.id);
      return res.json(data);
    } catch (e) {
      return res.status(e.code || 400).json({ message: e.message });
    }
  },

  // GET /appointments/:id
  getById: async (req, res) => {
    try {
      const data = await appointmentsService.getAppointmentById(req.params.id);
      return res.json(data);
    } catch (e) {
      return res.status(e.code || 400).json({ message: e.message });
    }
  },

  // PUT /appointments/:id
  update: async (req, res) => {
    try {
      const data = await appointmentsService.updateAppointment(req.params.id, req.body);
      return res.json(data);
    } catch (e) {
      return res.status(e.code || 400).json({ message: e.message });
    }
  },

  // PUT /appointments/:id/reschedule
  reschedule: async (req, res) => {
    try {
      const data = await appointmentsService.rescheduleAppointment(req.params.id, req.body);
      return res.json(data);
    } catch (e) {
      return res.status(e.code || 400).json({ message: e.message });
    }
  },

  // PATCH /appointments/:id/status
  updateStatus: async (req, res) => {
    try {
      const data = await appointmentsService.updateAppointmentStatus(
        req.params.id,
        req.body.status
      );
      return res.json(data);
    } catch (e) {
      return res.status(e.code || 400).json({ message: e.message });
    }
  },

  // POST /appointments/:id/checkin
  checkIn: async (req, res) => {
    try {
      const data = await appointmentsService.checkInAppointment(req.params.id);
      return res.json(data);
    } catch (e) {
      return res.status(e.code || 400).json({ message: e.message });
    }
  },

  // POST /appointments/:id/checkout
  checkOut: async (req, res) => {
    try {
      const data = await appointmentsService.checkOutAppointment(req.params.id);
      return res.json(data);
    } catch (e) {
      return res.status(e.code || 400).json({ message: e.message });
    }
  },

  // DELETE /appointments/:id
  remove: async (req, res) => {
    try {
      await appointmentsService.deleteAppointment(req.params.id);
      return res.json({ ok: true });
    } catch (e) {
      return res.status(e.code || 400).json({ message: e.message });
    }
  },
};
