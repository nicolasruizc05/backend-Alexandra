let express = require('express')
const rolController = require('../controllers/rolController')
let rolRoute = express.Router()
let jwt = require('jsonwebtoken')
require('dotenv').config()
let rol = new rolController()
function verificarT(req,res,next){
    let token = req.headers.authorization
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
rolRoute.post('/roles',rol.guardarRol)
rolRoute.get('/roles',rol.listarRol)
rolRoute.get('/roles/:idRol',verificarT,rol.buscarIdRol)
rolRoute.put('/roles/:idRol',verificarT,rol.actualizarRol)
rolRoute.delete('/roles/:idRol',verificarT,rol.eliminarRol)

module.exports = rolRoute