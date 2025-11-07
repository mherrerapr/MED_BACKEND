// Appointment model — Sequelize definition

const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db');

// Required associations (singleton import)
const Patient  = require('./patientModel');
const Provider = require('./providerModel');

const Appointment = sequelize.define('Appointment', {
  id:          { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  patient_id:  { type: DataTypes.INTEGER, allowNull: false },
  provider_id: { type: DataTypes.INTEGER, allowNull: false },

  // Metadata
  title:        { type: DataTypes.STRING(200), allowNull: true },
  service_name: { type: DataTypes.STRING(120), allowNull: true },

  status: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'scheduled', // scheduled|confirmed|checked_in|completed|canceled|no_show|rescheduled
  },

  // Schedule range
  starts_at: { type: DataTypes.DATE, allowNull: false },
  ends_at:   { type: DataTypes.DATE, allowNull: false },

  // Legacy fields (kept for backward compatibility)
  date:       { type: DataTypes.DATEONLY, allowNull: true },
  start_time: { type: DataTypes.TIME, allowNull: true },
  end_time:   { type: DataTypes.TIME, allowNull: true },

  checkin_time:  { type: DataTypes.DATE, allowNull: true },
  checkout_time: { type: DataTypes.DATE, allowNull: true },

  created_at: { type: DataTypes.DATE, allowNull: true },
}, {
  tableName: 'appointments',
  timestamps: false, // created_at handled at DB level
  underscored: true,
  validate: {
    endsAfterStarts() {
      if (this.starts_at && this.ends_at && this.ends_at <= this.starts_at)
        throw new Error('ends_at must be greater than starts_at');
    },
  },
});

// Associations
Appointment.belongsTo(Patient,  { foreignKey: 'patient_id',  as: 'patient' });
Appointment.belongsTo(Provider, { foreignKey: 'provider_id', as: 'provider' });

module.exports = Appointment;
