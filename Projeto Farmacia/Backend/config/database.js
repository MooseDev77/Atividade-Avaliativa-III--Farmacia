// config/database.js
const { Sequelize } = require('sequelize');

// Configure com suas credenciais do MySQL
const sequelize = new Sequelize('farmacia_db', 'root', null, {
  host: 'localhost',
  dialect: 'mysql',
});

module.exports = sequelize;