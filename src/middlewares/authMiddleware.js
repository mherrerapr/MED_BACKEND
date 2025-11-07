// JWT auth middleware
// Verifies token and attaches user context to req

const jwt = require('jsonwebtoken');
const Patient = require('../models/patientModel');

async function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'No token provided' });

  const parts = auth.split(' ');
  if (parts.length !== 2) return res.status(401).json({ message: 'Token error' });

  const [scheme, token] = parts;
  if (!/^Bearer$/i.test(scheme))
    return res.status(401).json({ message: 'Token malformatted' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await Patient.findByPk(decoded.id);
    if (!user) return res.status(401).json({ message: 'Invalid token user' });

    req.user = { id: user.id, email: user.email };
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

module.exports = authMiddleware;
