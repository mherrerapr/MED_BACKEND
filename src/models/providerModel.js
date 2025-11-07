// Provider model — Sequelize definition

const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db');

const Provider = sequelize.define('Provider', {
  id:           { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  // Basic identity
  first_name:   { type: DataTypes.STRING(100), allowNull: true },
  last_name:    { type: DataTypes.STRING(100), allowNull: true },
  display_name: { type: DataTypes.STRING(100), allowNull: false },

  // Contact info
  email:        { type: DataTypes.STRING(100), allowNull: true, validate: { isEmail: true } },
  phone:        { type: DataTypes.STRING(50), allowNull: true },

  // Professional details
  specialty:    { type: DataTypes.STRING(100), allowNull: true },
  photo_url:    { type: DataTypes.STRING(255), allowNull: true },
}, {
  tableName: 'providers',
  timestamps: false,
  underscored: false,
});

module.exports = Provider;
