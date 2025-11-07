// MedicalNote model — Sequelize definition

const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db');

// Required associations
const Patient     = require('./patientModel');
const Appointment = require('./appointmentModel');
const Provider    = require('./providerModel');

const MedicalNote = sequelize.define('MedicalNote', {
  id:         { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  note:       { type: DataTypes.TEXT, allowNull: false },
  created_by: { type: DataTypes.STRING(120), allowNull: true },

  // DB columns: patient_id, appointment_id (nullable), created_at
  created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
}, {
  tableName: 'medical_notes',
  timestamps: false, // handled manually via created_at
  underscored: true,
});

// Associations
MedicalNote.belongsTo(Patient,     { foreignKey: 'patient_id',     as: 'patient',    onDelete: 'CASCADE' });
MedicalNote.belongsTo(Appointment, { foreignKey: 'appointment_id', as: 'appointment', onDelete: 'SET NULL' });
MedicalNote.belongsTo(Provider,    { foreignKey: 'provider_id',    as: 'provider',   onDelete: 'SET NULL' });

module.exports = MedicalNote;
