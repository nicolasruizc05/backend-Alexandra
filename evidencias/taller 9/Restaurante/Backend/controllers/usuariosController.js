const {Usuario} = require('../models/index')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
class usuarioController{
    guardarUsuario = async(req,res,next)=>{
        try{
            let {nombre,correo,password}=req.body
            if(!nombre||!correo||!password){
                return res.status(400).json({
                    mensaje:"Todos los campos son obligatorios"
                })
            }
            let usuarioExistente = await Usuario.findOne({where:{correo}})
            if(usuarioExistente){
                return res.status(409).json({mensaje:"El correo ya se encuentra registrado"})
            }
            let passwordHash = await bcrypt.hash(password,10)
            let nuevoUsuario = await Usuario.create({
                nombre,correo,password:passwordHash
            })
            res.status(201).json({
                mensaje:"Usuario registrado correctamente",
                usuario:{
                    id:nuevoUsuario.id,
                    nombre:nuevoUsuario.nombre,
                    correo:nuevoUsuario.correo
                }
            })
        } catch (error){
            res.status(500).json({
                mensaje:"Error al registrar usuario",
                error:error.message
            })
        }
    }
    iniciarSesion = async (req,res,next)=>{
        try{
            let {correo,password}=req.body
            if(!correo || !password){
                return res.status(400).json({
                    mensaje:"Correo y contraseña son obligatorios"
                })
            }
            let usuario = await Usuario.findOne({where:{correo}})
            if (!usuario){
                return res.status(401).json({mensaje:"Usuario no encontrado"})
            }
            let validarPassword = await bcrypt.compare(password, usuario.password)
            if(!validarPassword){
                return res.status(401).json({mensaje:"Contraseña incorrecta"})
            }
            let token = jwt.sign({
                id:usuario.id,
                correo:usuario.correo
            },process.env.TOKEN_SECRET,{expiresIn:'1h'})
            res.status(200).json({mensaje:"Inicio de sesion exitoso",token})
        } catch (error){
            res.status(500).json({
                mensaje:"Error al inicar sesion",
                error:error.message
            })
        }
    }
}

module.exports = usuarioController