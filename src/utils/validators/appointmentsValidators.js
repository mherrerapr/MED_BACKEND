// Appointment validators using express-validator
const { body, param, query } = require('express-validator');

// Custom validator for time fields (HH:mm[:ss])
const time = () => body().custom((_, { req, path }) => {
  const v = path.split('.').reduce((o, k) => o?.[k], req.body);
  if (typeof v !== 'string') throw new Error(`${path} must be string HH:mm[:ss]`);
  if (!/^\d{2}:\d{2}(:\d{2})?$/.test(v)) throw new Error(`${path} invalid HH:mm[:ss] format`);
  return true;
});

// Basic id check
const validateIdOnly = [
  param('id').isInt().withMessage('id must be integer')
];

// Create validation rules
const validateCreate = [
  body('patient_id').isInt().withMessage('patient_id required'),
  body('provider_id').isInt().withMessage('provider_id required'),
  body('date').isISO8601().withMessage('invalid date (YYYY-MM-DD)'),
  body('start_time').matches(/^\d{2}:\d{2}(:\d{2})?$/).withMessage('start_time HH:mm[:ss]'),
  body('end_time').matches(/^\d{2}:\d{2}(:\d{2})?$/).withMessage('end_time HH:mm[:ss]'),
  body('reason').optional().isString(),
  body('status').optional().isIn(['scheduled', 'in_progress', 'completed', 'cancelled', 'no_show'])
];

// List query validation
const validateList = [
  query('patient_id').optional().isInt(),
  query('provider_id').optional().isInt(),
  query('date').optional().isISO8601(),
  query('status').optional().isIn(['scheduled', 'in_progress', 'completed', 'cancelled', 'no_show']),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

// Update validation
const validateUpdate = [
  param('id').isInt(),
  body('reason').optional().isString(),
  body('status').optional().isIn(['scheduled', 'in_progress', 'completed', 'cancelled', 'no_show'])
];

// Reschedule validation
const validateReschedule = [
  param('id').isInt(),
  body('date').isISO8601(),
  body('start_time').matches(/^\d{2}:\d{2}(:\d{2})?$/),
  body('end_time').matches(/^\d{2}:\d{2}(:\d{2})?$/),
  body('provider_id').optional().isInt()
];

// Status change validation
const validateStatus = [
  param('id').isInt(),
  body('status').isIn(['scheduled', 'in_progress', 'completed', 'cancelled', 'no_show'])
];

module.exports = {
  validateCreate,
  validateList,
  validateUpdate,
  validateReschedule,
  validateStatus,
  validateIdOnly
};
