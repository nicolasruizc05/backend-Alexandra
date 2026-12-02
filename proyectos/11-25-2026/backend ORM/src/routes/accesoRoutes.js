let express = require('express')
const accesoController = require('../controllers/accesoController')
let routeAcceso = express.Router()
let acceso = new accesoController
routeAcceso.post('/registrarse',acceso.registrarse)
routeAcceso.post('/login',acceso.inicioSesion)

module.exports = routeAcceso