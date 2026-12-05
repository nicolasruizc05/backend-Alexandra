import { useEffect, useState } from "react";
import { Button, Container, Table, Form } from "react-bootstrap";

export default function TablaUsuarios() {

    const [usuarios, setUsuarios] = useState([]);

    const [formulario, setFormulario] = useState({
        idUser: "",
        nombreUser: "",
        passwordUser: "",
        emailUser: "",
        idRol: ""
    });

    const consultarUsuarios = async () => {
        const [respuesta,setRespuesta]=useState([])
        const [mensaje,setMensaje]=useState("")
        let token = localStorage.getItem('token')
        const datos = await fetch('http://localhost:3000/api/usuario',{
            method:'GET',
            headers:{
                'Content-Type':'application/json',
                'Authorization':'Bearer '+token
            }
        });
        const data = await datos.json()
        setUsuarios(data)
        if (data.mensaje){
            setMensaje(mensaje)
            setRespuesta("")
        }else{
            if (data.respuesta.length>0){
                setRespuesta(data.respuesta[0].nombreUser)
                setMensaje("")
            }
        }
    };

    const actualizarUsuario = async (e) => {
        e.preventDefault();

        const respuesta = await fetch(
            `http://localhost:3000/api/v1/usuario/${formulario.idUser}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formulario)
        });

        const datos = await respuesta.json();
        console.log(datos);

        if (respuesta.ok) {
            await consultarUsuarios();
            setFormulario({
                idUser: "",
                nombreUser: "",
                passwordUser: "",
                emailUser: "",
                idRol: ""
            });
        }
    };

    const guardarUsuario = async (e) => {
        e.preventDefault();

        const respuesta = await fetch(
            'http://localhost:3000/api/v1/usuario', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formulario)
        });

        const datos = await respuesta.json();
        console.log(datos);

        if (respuesta.ok) {
            await consultarUsuarios();
            setFormulario({
                idUser: "",
                nombreUser: "",
                passwordUser: "",
                emailUser: "",
                idRol: ""
            });
        }
    };

    const eliminarUsuario = async (idUser) => {

        const respuesta = await fetch(
            `http://localhost:3000/api/v1/usuario/${idUser}`, {
            method: 'DELETE'
        });

        const datos = await respuesta.json();
        console.log(datos);

        if (respuesta.ok) {
            await consultarUsuarios();
        }
    };

    const seleccionarUsuario = (usuario) => {
        setFormulario({
            idUser: usuario.idUSer,
            nombreUser: usuario.nombreUser,
            passwordUser: usuario.passwordUser,
            emailUser: usuario.emailUser,
            idRol: usuario.idRol
        });
    };

    useEffect(() => {
        consultarUsuarios();
    }, []);

    return (
        <Container>
            <h1>Gestor de usuarios</h1>

            <Form onSubmit={formulario.idUser ? actualizarUsuario : guardarUsuario}>

                <Form.Group>
                    <Form.Label>Nombre Usuario</Form.Label>
                    <Form.Control
                        type="text"
                        value={formulario.nombreUser}
                        placeholder="Ingrese su nombre"
                        onChange={(e) => setFormulario({
                            ...formulario,
                            nombreUser: e.target.value
                        })}
                    />
                </Form.Group>

                <Form.Group>
                    <Form.Label>Contraseña</Form.Label>
                    <Form.Control
                        type="password"
                        value={formulario.passwordUser}
                        placeholder="Ingrese su contraseña"
                        onChange={(e) => setFormulario({
                            ...formulario,
                            passwordUser: e.target.value
                        })}
                    />
                </Form.Group>

                <Form.Group>
                    <Form.Label>Correo electronico</Form.Label>
                    <Form.Control
                        type="email"
                        value={formulario.emailUser}
                        placeholder="Ingrese su correo electronico"
                        onChange={(e) => setFormulario({
                            ...formulario,
                            emailUser: e.target.value
                        })}
                    />
                </Form.Group>

                <Form.Group>
                    <Form.Label>Rol</Form.Label>
                    <Form.Control
                        type="number"
                        value={formulario.idRol}
                        placeholder="Ingrese el numero de su rol"
                        onChange={(e) => setFormulario({
                            ...formulario,
                            idRol: e.target.value
                        })}
                    />
                </Form.Group>

                <Button type="submit">
                    {formulario.idUser ? "Actualizar" : "Registrar"}
                </Button>

            </Form>

            <hr />

            <Table striped bordered hover>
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
                    {usuarios.map((usuario) => (
                        <tr key={usuario.idUSer}>
                            <td>{usuario.idUSer}</td>
                            <td>{usuario.nombreUser}</td>
                            <td>{usuario.passwordUser}</td>
                            <td>{usuario.emailUser}</td>
                            <td>{usuario.idRol}</td>

                            <td>
                                <Button
                                    onClick={() => seleccionarUsuario(usuario)}
                                >
                                    Seleccionar
                                </Button>

                                <Button
                                    variant="danger"
                                    onClick={() => eliminarUsuario(usuario.idUSer)}
                                >
                                    Eliminar
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
}