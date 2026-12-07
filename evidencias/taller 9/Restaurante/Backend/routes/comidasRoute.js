const express = require('express')
const comidasController = require('../controllers/comidasController')
const { verificarT } = require('./usuariosRoute')

const comidasRoute = express.Router()

let comida = new comidasController()

comidasRoute.get('/',comida.listarComidas)
comidasRoute.get('/:id',comida.buscarComida)
comidasRoute.post('/',verificarT,comida.guardarComida)
comidasRoute.put('/:id',verificarT,comida.actualizarComida)
comidasRoute.delete('/:id',verificarT,comida.eliminarComida)

module.exports = comidasRoute