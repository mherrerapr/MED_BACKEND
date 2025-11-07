// Patient model — Sequelize definition

const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db');

const Patient = sequelize.define('Patient', {
  id:            { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  first_name:    { type: DataTypes.STRING, allowNull: false },
  last_name:     { type: DataTypes.STRING, allowNull: false },
  email:         { type: DataTypes.STRING, unique: true, allowNull: false },

  // Optional credentials and contact
  password:      { type: DataTypes.STRING, allowNull: true },
  phone:         { type: DataTypes.STRING, allowNull: true },
  address:       { type: DataTypes.STRING },

  // State and access
  is_active:     { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  is_exitus:     { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  access_portal: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },

  // Profile
  date_of_birth: { type: DataTypes.DATEONLY, allowNull: true },
  record_status: {
    type: DataTypes.ENUM('open', 'in_progress', 'closed', 'archived'),
    allowNull: false,
    defaultValue: 'open',
  },
}, {
  underscored: true,
  tableName: 'patients',
  timestamps: true,
});

module.exports = Patient;
