const { DataTypes } = require("sequelize");
const conexion = require("../db/db");

let Rol = conexion.define('rol',{
    idRol:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    nombreRol:{
        type:DataTypes.STRING(200),
        allowNull:false
    }
},{
    tableName:'rol',
    timestamps:false
})
module.exports= Rol