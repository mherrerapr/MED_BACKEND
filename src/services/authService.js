// Auth service — handles patient registration and login flow

const Patient = require('../models/patientModel');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');

// register new patient (basic signup)
async function register({ first_name, last_name, email, password, address }) {
  const exists = await Patient.findOne({ where: { email } });
  if (exists) throw new Error('Email already in use');

  const hashed = await bcrypt.hash(password, 10);
  const p = await Patient.create({ first_name, last_name, email, password: hashed, address });

  const out = p.toJSON();
  delete out.password;
  return out;
}

// login with email/password and issue JWT
async function login({ email, password }) {
  const p = await Patient.findOne({ where: { email } });
  if (!p) throw new Error('Invalid credentials');

  const ok = await bcrypt.compare(password, p.password);
  if (!ok) throw new Error('Invalid credentials');

  const token = jwt.sign(
    { id: p.id, email: p.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  const out = p.toJSON();
  delete out.password;

  return { user: out, token };
}

module.exports = { register, login };
