import { useState } from "react"
import { Button, Form } from "react-bootstrap"
export default function Login (){
    const [emailUser,setEmailUser]=useState("")
    const [passwordUser,setPasswordUser]=useState("")
    async function  logeo(){
        let respuesta = await fetch('http://localhost:3000/api/login',{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                emailUser:emailUser,
                passwordUser:passwordUser
            })
        }    
    )
        let resp = await respuesta.json()
        localStorage.setItem('usuario',resp.usuario)
        localStorage.setItem('token',resp.token)
    }
    return(
    <div>
        <Form>
                <Form.Group>
                    <Form.Label>Correo Electronico </Form.Label>
                    <Form.Control type="email" placeholder="Ingrese su correo electronico" onChange={(e)=>setEmailUser(e.target.value)}></Form.Control>
                </Form.Group>
                <Form.Group>
                    <Form.Label>Contraseña </Form.Label>
                    <Form.Control type="password" placeholder="Ingrese su correo electronico" onChange={(e)=>setPasswordUser(e.target.value)}></Form.Control>
                </Form.Group>
                <Button onClick={logeo}>Iniciar Sesion</Button>
            </Form>
    </div>
)}