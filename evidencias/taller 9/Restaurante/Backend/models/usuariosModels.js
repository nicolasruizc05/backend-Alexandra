const { DataTypes } = require("sequelize");
const conexion = require("../config/database");

const Usuario = conexion.define('Usuarios',{
    Id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    nombre:{
        type:DataTypes.STRING(100),
        allowNull:false
    },
    correo:{
        type:DataTypes.STRING(150),
        allowNull:false,
        unique:true
    },
    password:{
        type:DataTypes.STRING(255),
        allowNull:false
    }
},{
    tableName:"Usuarios",
    timestamps:false
})
module.exports=Usuario