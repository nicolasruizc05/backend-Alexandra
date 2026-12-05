const express = require('express')
const usuarioController = require('../controllers/usuariosController')
const usuarioRoute = express.Router()
let usuario = new usuarioController()
usuarioRoute.post('/register',usuario.guardarUsuario)
usuarioRoute.post('/login',usuario.iniciarSesion)

module.exports = usuarioRoute