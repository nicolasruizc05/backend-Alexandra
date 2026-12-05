const express = require('express')
const cors = require('cors')
require('dotenv').config()
const PORT =3000
const usuarioRoute = require('./routes/usuariosRoute')


const app = express()

app.use(cors())
app.use(express.json())

app.use('/api',usuarioRoute)


app.listen(PORT,()=>{
    console.log(`Servidor ejecutandose en el puerto ${PORT}`)
})
