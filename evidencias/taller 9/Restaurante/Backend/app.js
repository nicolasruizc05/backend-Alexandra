const express = require('express')
const cors = require('cors')
require('dotenv').config()
const PORT =3000
const {usuarioRoute} = require('./routes/usuariosRoute')
const comidasRoute = require('./routes/comidasRoute')


const app = express()

app.use(cors())
app.use(express.json())

app.use('/api',usuarioRoute)
app.use('/api/comidas',comidasRoute)


app.listen(PORT,()=>{
    console.log(`Servidor ejecutandose en el puerto ${PORT}`)
})
