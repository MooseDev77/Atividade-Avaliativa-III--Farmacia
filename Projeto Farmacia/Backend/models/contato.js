// models/contato.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Vamos criar este arquivo a seguir

const Contato = sequelize.define('Contato', {
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  telefone: {
    type: DataTypes.STRING,
    allowNull: true, // Pode ser nulo se preferir
  },
  mensagem: {
    type: DataTypes.TEXT, // TEXT para mensagens mais longas
    allowNull: false,
  },
});

module.exports = Contato;