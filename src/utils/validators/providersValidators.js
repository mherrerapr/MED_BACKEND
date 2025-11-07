// Provider validators (express-validator)
const { body, param, query } = require('express-validator');

// Custom rule — at least one name must exist
const requireSomeName = body().custom((_, { req }) => {
  const { display_name, first_name, last_name } = req.body || {};
  const hasDisplay = typeof display_name === 'string' && display_name.trim();
  const hasFirst   = typeof first_name === 'string' && first_name.trim();
  const hasLast    = typeof last_name === 'string' && last_name.trim();
  if (!hasDisplay && !hasFirst && !hasLast)
    throw new Error('Must provide display_name or (first_name/last_name).');
  return true;
});

// Basic id param check
const validateIdOnly = [
  param('id').isInt().withMessage('id must be integer'),
];

// Validation for create
const validateCreate = [
  requireSomeName,
  body('display_name').optional().isString().isLength({ max: 100 }),
  body('first_name').optional().isString().isLength({ max: 100 }),
  body('last_name').optional().isString().isLength({ max: 100 }),
  body('email').optional().isEmail().isLength({ max: 100 }),
  body('phone').optional().isString().isLength({ max: 50 }),
  body('specialty').optional().isString().isLength({ max: 100 }),
  body('photo_url').optional().isURL().isLength({ max: 255 }),
];

// Validation for update
const validateUpdate = [
  param('id').isInt(),
  body('display_name').optional().isString().isLength({ max: 100 }),
  body('first_name').optional().isString().isLength({ max: 100 }),
  body('last_name').optional().isString().isLength({ max: 100 }),
  body('email').optional().isEmail().isLength({ max: 100 }),
  body('phone').optional().isString().isLength({ max: 50 }),
  body('specialty').optional().isString().isLength({ max: 100 }),
  body('photo_url').optional().isURL().isLength({ max: 255 }),
];

// List query validation
const validateList = [
  query('q').optional().isString().isLength({ max: 200 }),
  query('specialty').optional().isString().isLength({ max: 100 }),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

module.exports = {
  validateCreate,
  validateUpdate,
  validateList,
  validateIdOnly
};
