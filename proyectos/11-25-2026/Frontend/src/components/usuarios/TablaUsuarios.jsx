import { useEffect, useState } from "react";
import { Button, Container, Table } from "react-bootstrap";

export default function TablaUsuarios(){
    const [usuarios,setUsuarios]=useState([])
    const [formulario,setFormulario]= useState({
        nombreUser: "",
        passwordUser:"",
        emailUser:"",
        idRol:""
    })
    const consultarUsuarios = async()=>{
        const respuesta= await fetch('http://localhost:3000/api/v1/usuario')
        const datos = await respuesta.json()
        setUsuarios(datos)
    }
    const actualizarUsuario = async (e)=>{
        e.preventDefault()
        const respuesta= await fetch (`http://localhost:3000/api/v1/usuario${formulario.idUser}`,{
            method:'PUT',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(formulario)
        })
        const datos= await respuesta.json()
        console.log(datos)
        if (respuesta.ok){
            await consultarUsuarios()
        }
    }
    const guardarUsuario = async(e)=>{
        e.preventDefault()
        const respuesta = await fetch(`http://localhost:3000/api/v1/usuario`,{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(formulario)
        })
        if (respuesta.ok){
            const datos= await respuesta.json()
            await consultarUsuarios()
        }
    }
    const eliminarUsuario = async (idUser)=>{
        const respuesta = await fetch (`http://localhost:3000/api/v1/usuario/${idUser}`,{
            method:'DELETE'
        })
        const datos = await respuesta.json()
        console.log(datos)
        if (respuesta.ok){
            await consultarUsuarios()
        }
        useEffect(()=>{
            const cargarUsuarios = async()=>{
                await consultarUsuarios()
            }
            cargarUsuarios()
        },[])
    }
    return(
        <Container>
            <Container>
            <Form>
                <Form.Group>
                    <Form.Label>Nombre Usuario</Form.Label>
                    <Form.Control type="text" value={formulario.nombreUser} placeholder="Ingrese su nombre" onChange={(e)=>setFormulario({...formulario,nombreUser:e.target.value})}/>
                </Form.Group>
                <Form.Group>
                    <Form.Label>Contraseña</Form.Label>
                    <Form.Control type="password" value={formulario.passwordUser} placeholder="Ingrese su contraseña" onChange={(e)=>setFormulario({...formulario,passwordUser:e.target.value})}/>
                </Form.Group>
                <Form.Group>
                    <Form.Label>Correo electronico</Form.Label>
                    <Form.Control type= "email" value={formulario.emailUser} placeholder="Ingrese su correo electronico" onChange={(e)=>setFormulario({...formulario,emailUser:e.target.value})}/>
                </Form.Group>
                <Form.Group>
                    <Form.Label>Rol</Form.Label>
                    <Form.Control type="number" value={formulario.idRol} placeholder="Ingrese el numero que corresponda a su rol" onChange={(e)=>setFormulario({...formulario,idRol:e.target.value})}/>
                </Form.Group>
                <Button>Registrar</Button>
            </Form>
        </Container>
            <h1>Gestor de usuarios</h1>
            <Table>
                <thead>
                <tr>
                    <th>Id</th>
                    <th>Nombre</th>
                    <th>Contraseña</th>
                    <th>Email</th>
                    <th>Rol</th>
                    <th>Acciones</th>
                </tr>
                </thead>
                <tbody>
                    {usuarios.map((usuario)=>(
                    <tr key={usuario.idUSer}>
                    <td>{usuario.idUSer}</td>
                    <td>{usuario.nombreUser}</td>
                    <td>{usuario.passwordUser}</td>
                    <td>{usuario.emailUser}</td>
                    <td>{usuario.idRol}</td>
                    <td>
                        <Button onClick={actualizarUsuario}>Actualizar</Button>
                        <Button onClick={eliminarUsuario}>Eliminar</Button>
                    </td>
                    </tr>
                ))}
                </tbody>
                <Button onClick={guardarUsuario}>Registrar Usuario</Button>
            </Table>
        </Container>
    )
}