const Usuarios = require("../models/usuariosModels");
const rolController = require("./rolController");
class usuarioController{
    guardarUsuario = async (req,res)=>{
        let {nombreUser,passwordUser,emailUser,idRol}=req.body
        let respuesta = await Usuarios.create({nombreUser,passwordUser,emailUser,idRol})
        return res.json({mensaje:"Usuario creado correctamente"})
    }
    listaUsuario = async (req,res)=>{
        let resp = await Usuarios.findAll()
        return res.json({
            respuesta:resp
        })
    }
    buscarIdUsuario = async(req,res)=>{
        let {idUser}= req.params
        let {nombreUser,passwordUser,emailUser,idRol}=req.body
        let busca = await Usuarios.findByPk(idUser)
        return res.json({
            respuesta:busca
        })
    }
    actualizarUsuario = async(req,res)=>{
        let {idUser}=req.params
        let {nombreUser,passwordUser,emailUser,idRol}=req.body
        let busca = await Usuarios.findByPk(idUser)
        if(busca){
            await busca.update({nombreUser,passwordUser,emailUser,idRol})
            return res.json({
                mensaje:"Usuario actualizado correctamente",
                datos:busca
            })
        }
    }
    eliminarUsuario = async(req,res)=>{
        let {idUser}=req.params
        let busca = await Usuarios.findByPk(idUser)
        if (busca){
            await busca.destroy()
            return res.json({
                mensaje:"Usuario eliminado correctamente"
            })
        }
    }
}
module.exports= usuarioController