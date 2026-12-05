const { DataTypes } = require("sequelize");
const conexion = require("../db/db");
const Usuarios = require("./usuariosModels");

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
Rol.asociate=(models)=>{
    Rol.hasMany(models.Usuarios,{
        foreignKey:"idRol", 
        as: "usuarios"
    })
}

module.exports= Rol