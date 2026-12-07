const {Comida} = require('../models/index')
class comidasController{
    guardarComida = async(req,res,next)=>{
        try{
            let {nombre,descripcion,precio,categoria,imagen,disponible}= req.body
            if (!['Almuerzo', 'Postre', 'Bebida'].includes(categoria)) {
                return res.status(400).json({
                    mensaje: "Categoría no válida"
                })
            }
            let resp = await Comida.create({nombre,descripcion,precio,categoria,imagen,disponible,id_usuario:req.usuario.id})
            return res.status(201).json({
                mensaje:"Comida guardada correctamente",
                comida:resp
            })
        }catch(error){
            return res.status(500).json({
                mensaje:"No se pudo crear la comida",
                error:error.message
            })
        }
    }
    listarComidas = async (req,res,next)=>{
        try{
            let comidas = await Comida.findAll()
            return res.status(200).json(comidas)
        }catch (error){
            return res.status(500).json({
                mensaje:"Error al listar las comidas",
                error:error.message
            })
        }
    }
    buscarComida = async (req,res,next)=>{
        try{
            let comida = await Comida.findByPk(req.params.id)
            if (!comida){
                return res.status(404).json({
                    mensaje:"Comida no encontrada"
                })
            }
            return res.status(200).json(comida)
        }catch(error){
            return res.status(500).json({
                mensaje:"Error al buscar la comida",
                error:error.message
            })
        }
    }
    actualizarComida = async(req,res,next)=>{
        try{
            let {id}= req.params
            let {nombre,descripcion,precio,categoria,imagen,disponible}=req.body
            let busca = await Comida.findByPk(id)
            if(!busca){
                return res.status(404).json({
                    mensaje:"Comida no encontrada"
                })
            }
            if (busca.id_usuario !== req.usuario.id){
                return res.status(401).json({
                    mensaje:"No tienes permiso para modificar esta comida"
                })
            }
            await busca.update({nombre,descripcion,precio,categoria,imagen,disponible})
            return res.status(200).json({
                mensaje:"Comida actualizada correctamente",
                datos:busca
            })
        }catch (error){
            return res.status(500).json({
                mensaje:"Error al actualizar comida",
                error:error.message
            })
        }
    }
    eliminarComida = async (req,res,next)=>{
        try{
            let {id}=req.params
            let busca = await Comida.findByPk(id)
            if (!busca){
                return res.status(404).json({
                    mensaje:"Comida no encontrada"
                })
            }
            if (busca.id_usuario !== req.usuario.id){
                return res.status(403).json({
                    mensaje:"No tienes permiso para eliminar esta comida"
                })
            }
            await busca.destroy()
            return res.status(200).json({
                mensaje:"Comida eliminada correctamente"
            })
        }catch(error){
            return res.status(500).json({
                mensaje:"Error al eliminar Comida",
                error:error.message
            })
        }
    }
}
module.exports = comidasController