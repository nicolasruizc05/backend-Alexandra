const express = require('express')
const app = express()
require('dotenv').config()
const PORT = process.env.PORT
const cors = require('cors')
const rolRoute = require('./src/routes/rolRoutes')
const usuarioRoute = require('./src/routes/usuariosRoutes')
const routeAcceso = require('./src/routes/accesoRoutes')

app.use(express.json())
app.use(cors())
app.use('/api',rolRoute)
app.use('/api',usuarioRoute)
app.use('/api',routeAcceso)

app.listen(PORT,()=>{
    console.log(`Servidor ejecutandose en el puerto ${PORT}`)
})