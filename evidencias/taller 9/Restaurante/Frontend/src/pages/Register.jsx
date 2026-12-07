import { useState } from "react"
import { Container, Form } from "react-bootstrap"
import { Link } from "react-router-dom"
import Swal from "sweetalert2"
import './Register.css'

export default function Register() {

    const [nombre, setNombre] = useState("")
    const [correo, setCorreo] = useState("")
    const [password, setPassword] = useState("")

    let registrarUsuario = async (e) => {
        e.preventDefault()

        try {
            let respuesta = await fetch("http://localhost:3000/api/register", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    nombre,
                    correo,
                    password
                })
            })

            let datos = await respuesta.json()

            if (!respuesta.ok) {
                Swal.fire({
                    title: 'Error',
                    text: datos.mensaje,
                    icon: 'error',
                    confirmButtonColor: '#315C4C'
                })
            }
            else {
                Swal.fire({
                    title: '¡Registro exitoso!',
                    text: 'Tu cuenta ha sido creada correctamente',
                    icon: 'success',
                    confirmButtonColor: '#315C4C'
                })
            }
        }
        catch (error) {
            Swal.fire({
                title: 'Error de conexión',
                text: 'No fue posible conectar con el servidor',
                icon: 'warning',
                confirmButtonColor: '#315C4C'
            })

            console.log("Error:", error)
        }
    }
        return(
        <Container className="pagina-register">
            <Container className="contenedor-register">
                <Link to="/" className="nombre-restaurante">
                    Restaurante Ruiz
                </Link>
                <Container className="encabezado-register">
                    <span>ÚNETE A NOSOTROS</span>
                    <h1>Crear cuenta</h1>
                    <p>Registra tus datos para continuar</p>
                </Container>
                <Form onSubmit={registrarUsuario}>

                    <Form.Group className="grupo-campo">
                        <Form.Label>Nombre completo</Form.Label>
                        <Form.Control
                            type="text"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            placeholder="Ingrese su nombre"
                            required
                        />
                    </Form.Group>

                    <Form.Group className="grupo-campo">
                        <Form.Label>Correo electrónico</Form.Label>
                        <Form.Control
                            type="email"
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                            placeholder="ejemplo@correo.com"
                            required
                        />
                    </Form.Group>

                    <Form.Group className="grupo-campo">
                        <Form.Label>Contraseña</Form.Label>
                        <Form.Control
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Ingrese su contraseña"
                            required
                        />
                    </Form.Group>

                    <button type="submit" className="boton-register">
                        Registrarse
                    </button>

                </Form>
                <Container className="pie-register">
                    <p>¿Ya tienes cuenta?</p>
                    <Link to="/login">Iniciar sesión</Link>
                </Container>
            </Container>
        </Container>
    )
    }