// Provider routes — CRUD with validation middleware

const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/providersController');
const auth = require('../middlewares/authMiddleware');

const handleValidation = require('../utils/validators/handleValidation');
const {
  validateCreate,
  validateUpdate,
  validateList,
  validateIdOnly
} = require('../utils/validators/providersValidators');

// routes mapping
router.get('/',       auth, validateList,   handleValidation, ctrl.getAll);
router.get('/:id',    auth, validateIdOnly, handleValidation, ctrl.getById);
router.post('/',      auth, validateCreate, handleValidation, ctrl.create);
router.put('/:id',    auth, validateUpdate, handleValidation, ctrl.update);
router.delete('/:id', auth, validateIdOnly, handleValidation, ctrl.remove);

module.exports = router;
