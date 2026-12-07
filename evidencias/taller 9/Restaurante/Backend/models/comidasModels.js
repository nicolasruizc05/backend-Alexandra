const { DataTypes } = require("sequelize");
const conexion = require("../config/database");

const Comida = conexion.define('Comidas',{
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
    descripcion:{
        type:DataTypes.TEXT,
        allowNull:false
    },
    precio:{
        type:DataTypes.DECIMAL(10,2),
        allowNull:false
    },
    categoria:{
        type:DataTypes.ENUM('Almuerzo','Bebida','Postre'),
        allowNull:false
    },
    imagen:{
        type:DataTypes.STRING(255),
        allowNull:true
    },
    disponible:{
        type:DataTypes.BOOLEAN,
        defaultValue:true
    },
    id_usuario:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
},{
    tableName:"Comidas",
    timestamps:false
})
module.exports = Comida