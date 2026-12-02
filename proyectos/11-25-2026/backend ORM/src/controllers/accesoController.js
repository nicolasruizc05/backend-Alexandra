const Rol = require("../models/rolModels");
const Usuarios = require("../models/usuariosModels");
let bcrypt = require('bcrypt')
let jwt = require('jsonwebtoken')
require('dotenv').config()
class accesoController{
    registrarse=async(req,res)=>{
        let{nombreUser,passwordUser,emailUser,idRol}= req.body
        let contraencript=await bcrypt.hash(passwordUser,10)
        let respuesta= await Usuarios.create({nombreUser,passwordUser:contraencript,emailUser,idRol})
        //crear el JWT
        let token= await jwt.sign({
            id:respuesta,
            email:emailUser,
            idRol:idRol
        },process.env.TOKEN_SECRET,{
            expiresIn:"2h"
        })
        return res.json({
            usuario:emailUser,
            token:token
        })


    }
    inicioSesion= async(req,res)=>{
        let {emailUser,passwordUser}=req.body
        let respuesta = await Usuarios.findOne({
            where:{
                emailUser:emailUser
            }
        })
        console.log(respuesta)
        let validar= await bcrypt.compare(passwordUser,respuesta.passwordUser
        )
        if (validar){
            let token= jwt.sign({
                id:respuesta.idUser,
                email:respuesta.emailUser,
                idRol:respuesta.idRol
            },process.env.TOKEN_SECRET,{
                expiresIn:"2h"
        })
        return res.json({
            usuario:emailUser,
            token:token
        })
        }
    }
}
module.exports = accesoController