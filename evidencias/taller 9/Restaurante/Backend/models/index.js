const Comida = require("./comidasModels");
const Usuario = require("./usuariosModels");

Usuario.hasMany(Comida,{foreignKey:'id_usuario'})

Comida.belongsTo(Usuario,{foreignKey:'id_usuario'})

module.exports ={Usuario,Comida}