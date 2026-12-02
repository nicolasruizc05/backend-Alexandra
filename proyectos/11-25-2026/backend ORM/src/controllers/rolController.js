const Rol = require("../models/rolModels");
class rolController{
    guardarRol = async(req,res)=>{
        let {nombreRol}=req.body
        let respuesta = await Rol.create({nombreRol})
        return res.json({mensaje:"Rol creado correctamente"})
    }
    listarRol = async(req,res)=>{
        let respuesta = await Rol.findAll()
        return res.json({respuesta:respuesta})
    }
    buscarIdRol = async(req,res)=>{
        let {idRol}= req.params
        let busca = await Rol.findByPk(idRol)
        return res.json({respuesta:busca})
    }
    actualizarRol = async(req,res)=>{
        let {idRol}=req.params
        let {nombreRol}=req.body
        let busca = await Rol.findByPk(idRol)
        if(busca){
            await busca.update({nombreRol})
            return res.json({
                mensaje:"Elemento actualizado correctamente",
                registro:busca
            })
        }
    }
    eliminarRol = async(req,res)=>{
        let {idRol}= req.params
        let busca = await Rol.findByPk(idRol)
        if (busca){
            await busca.destroy()
            return res.json({
                mensaje:"Rol elimando exitosamente"
            })
        }
    }
}
module.exports = rolController