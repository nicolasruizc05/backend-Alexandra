import { useState } from "react"
import { Container,Form } from "react-bootstrap"
import {  Link, useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import './Login.css'


export default function Login(){
    const [correo,setCorreo]=useState("")
    const [password,setPassword]=useState("")
    const navegar = useNavigate()
    let iniciarSesion = async (e)=>{
        e.preventDefault()
        try{
            let respuesta = await fetch('http://localhost:3000/api/login',{
                method:"POST",
                headers:{
                    'Content-Type':'application/json'
                },
                body: JSON.stringify({
                    correo,password
                })
            })
            let datos = await respuesta.json()
            if(!respuesta.ok){
                Swal.fire({
                    title:'Error',
                    text:datos.mensaje,
                    icon:'error',
                    confirmButtonColor:'#315C4C'
                })
                return
            }
            localStorage.setItem('token',datos.token)
            Swal.fire({
                title: '¡Bienvenido!',
                text: 'Inicio de sesión exitoso',
                icon: 'success',
                confirmButtonColor: '#315C4C'
            })
            navegar('/comidas')
        }catch (error) {
            Swal.fire({
                title: 'Error de conexión',
                text: 'No fue posible conectar con el servidor',
                icon: 'warning',
                confirmButtonColor: '#315C4C'
    })

    console.log("Ocurrió un error:", error)
}
    }
    return(
        <Container className="pagina-login">
            <Container className="contenedor-login">
                <Link to="/" className="nombre-restaurante">Restaurante Ruiz</Link>
                <Container className="encabezado-login">
                    <span>BIENVENIDO DE NUEVO</span>
                    <h1>Iniciar sesión</h1>
                    <p>Ingrese sus datos para continuar</p>
                </Container>
                <Form onSubmit={iniciarSesion}>
                    <Form.Group className="grupo-campo">
                        <Form.Label>Correo electronico</Form.Label>
                        <Form.Control type="email" id="correo" placeholder="ejemplo@correo.com" onChange={(e)=>setCorreo(e.target.value)} required />
                    </Form.Group>
                    <Form.Group className="grupo-campo">
                        <Form.Label>Contraseña</Form.Label>
                        <Form.Control type="password" id="password" placeholder="Ingrese su contraseña" onChange={(e)=>setPassword(e.target.value)} required />
                    </Form.Group>
                    <button type="submit" className="boton-login">
                        Iniciar sesión
                    </button>
                </Form>
                <Container className="pie-login">
                    <p>No tienes una cuenta</p>
                    <Link to="/register">Registrarse</Link>
                </Container>
            </Container>
        </Container>
    )
}