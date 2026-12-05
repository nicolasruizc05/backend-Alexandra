const { DataTypes } = require("sequelize");
const conexion = require("../db/db");
const Rol = require("./rolModels");

let Usuarios = conexion.define('usuarios',{
    idUser:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    nombreUser:{
        type:DataTypes.STRING(200),
        allowNull:true
    },
    passwordUser:{
        type:DataTypes.STRING(200),
        allowNull:false
    },
    emailUser:{
        type:DataTypes.STRING(100),
        allowNull:true,
        unique:true
    },
    idRol:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
},{
    tableName:'usuarios',
    timestamps:false
}
)
Usuarios.asociate=(models)=>{
    Usuarios.belongsTo(models.Rol,{
        foreignKey:"idRol",
        as:"rol"
    })
}
module.exports = Usuarios