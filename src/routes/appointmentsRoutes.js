// Routes for appointment endpoints — fully validated + auth protected

const express = require('express');
const router = express.Router();

const auth = require('../middlewares/authMiddleware');
const ctrl = require('../controllers/appointmentsController');

const {
  validateCreate,
  validateList,
  validateUpdate,
  validateReschedule,
  validateStatus,
  validateIdOnly,
} = require('../utils/validators/appointmentsValidators');

const handleValidation = require('../utils/validators/handleValidation');

// -------- ROUTES --------

// read
router.get('/',              auth, validateList,      handleValidation, ctrl.list);
router.get('/:id',           auth, validateIdOnly,    handleValidation, ctrl.getById);
router.get('/patient/:id',   auth, validateIdOnly,    handleValidation, ctrl.getByPatient);
router.get('/provider/:id',  auth, validateIdOnly,    handleValidation, ctrl.getByProvider);

// write
router.post('/',             auth, validateCreate,     handleValidation, ctrl.create);
router.put('/:id',           auth, validateUpdate,     handleValidation, ctrl.update);
router.put('/:id/reschedule',auth, validateReschedule, handleValidation, ctrl.reschedule);
router.put('/:id/status',    auth, validateStatus,     handleValidation, ctrl.updateStatus);

// workflow actions
router.put('/:id/checkin',   auth, validateIdOnly,     handleValidation, ctrl.checkIn);
router.put('/:id/checkout',  auth, validateIdOnly,     handleValidation, ctrl.checkOut);

// delete
router.delete('/:id',        auth, validateIdOnly,     handleValidation, ctrl.remove);

module.exports = router;
