const {  DataTypes } = require('sequelize');
const sequelize = require('../db');

const User =sequelize.define('Users',{
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name:{type:DataTypes.STRING, allowNull: false},
    email:{type:DataTypes.STRING, allowNull: false, unique: {
    name: "unique_email"
  }},
  password:{type: DataTypes.STRING, allowNull:false}
})

module.exports = User