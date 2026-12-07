const express = require('express')
const usuarioController = require('../controllers/usuariosController')
const jwt = require('jsonwebtoken')
const usuarioRoute = express.Router()
function verificarT(req, res, next) {
    let token = req.headers.authorization

    if (!token) {
        return res.status(401).json({
            mensaje: "No se proporcionó un token"
        })
    }

    let tokenSB = token.split(' ')

    if (tokenSB.length !== 2 || tokenSB[0] !== 'Bearer' || !tokenSB[1]) {
        return res.status(401).json({
            mensaje: "Formato de token inválido"
        })
    }

    jwt.verify(tokenSB[1], process.env.TOKEN_SECRET, (error, usuario) => {
    if (error) {
        return res.status(401).json({
            mensaje: "Token inválido"
        })
    } else {
        req.usuario = usuario

        console.log(req.usuario)

        next()
    }
})
}
let usuario = new usuarioController()
usuarioRoute.post('/register',usuario.guardarUsuario)
usuarioRoute.post('/login',usuario.iniciarSesion)

module.exports = {usuarioRoute,verificarT}