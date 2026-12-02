import { useEffect, useState } from "react"
import { Button, Container, Form, Table} from "react-bootstrap"


export default function TablaRoles(){
    const [roles,setRoles]=useState([])
    const [formulario,setFormulario]=useState({
        nombreRol:""
    })
    const consultarRol = async()=>{
        const respuesta = await fetch ('http://localhost:3000/api/v1/roles')
        const datos = await respuesta.json()
        setRoles(datos)
    }
    const actualizarRol = async(e)=>{
        e.preventDefault()
        const respuesta = await fetch (`http://localhost:3000/api/v1/roles/${formulario.idRol}`,{
            method:'PUT',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(formulario)
        })
        const datos = await respuesta.json()
        console.log(datos)
        if(respuesta.ok){
            await consultarRol()
        }
    }
    const guardarRol = async(e)=>{
        const respuesta = await fetch(`http://localhost:3000/api/v1/roles`,{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(formulario)
        })
    }
    const eliminarRol = async (idRol)=>{
        const respuesta = await fetch (`http://localhost:3000/api/v1/roles/${idRol}`,{
            method:'DELETE'
        })
        const datos= await respuesta.json()
        console.log(datos)
        if(respuesta.ok){
            await consultarRol()
        }
        useEffect(()=>{
            const cargarRoles = async()=>{
                await consultarRol()
            }
            cargarRoles()
        },[])
    }
    return(
        <Container>
            <Form>
                <Form.Group>
                    <Form.Label>Rol</Form.Label>
                    <Form.Control value={""} placeholder="Ingrese el rol a registrar" onChange={()=>{}}></Form.Control>
                </Form.Group>
                <Button>Registrar</Button>
            </Form>
            <h1>Gestion de roles</h1>
            <Table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Rol</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
            </Table>
        </Container>
    )
}