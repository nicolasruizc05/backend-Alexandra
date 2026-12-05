let express = require('express')
const usuarioController = require('../controllers/usuariosController')
let usuarioRoute= express.Router()
let jwt = require('jsonwebtoken')
require('dotenv').config()

let usuario = new usuarioController()
//next sirve para cuando se presenta un error en ruta, se ejecute la siguiente ruta, las autenticaciones se hace en las rutas
function verificarT(req,res,next){
    let token = req.headers.authorization
    // Bearer ajsflkgsd
    let tokenSB = token.split(' ')[1]
    jwt.verify(tokenSB,process.env.TOKEN_SECRET,(error,usuario)=>{
        if(error){
            return res.json({mensaje:"Token invalido"})
        }
        else{
            req.usuario=usuario
            next()
        }
    })
}
usuarioRoute.post('/usuario',usuario.guardarUsuario)
usuarioRoute.get('/usuario',verificarT,usuario.listaUsuario)
usuarioRoute.get('/usuario/:idUser',verificarT,usuario.buscarIdUsuario)
usuarioRoute.put('/usuario/:idUser',verificarT,usuario.actualizarUsuario)
usuarioRoute.delete('/usuario',verificarT,usuario.eliminarUsuario)

module.exports = usuarioRoute