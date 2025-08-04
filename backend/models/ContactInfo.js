const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ContactInfo = sequelize.define('ContactInfo', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: ''
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: ''
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: ''
  },
  businessHours: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: ''
  }
}, {
  tableName: 'contact_info',
  timestamps: true
});

module.exports = ContactInfo; 