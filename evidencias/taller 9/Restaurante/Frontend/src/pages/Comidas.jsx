import { useEffect, useState } from "react"
import { Container, Table } from "react-bootstrap"
import CrearComida from "../components/CrearComida"
import EditarComida from "../components/EditarComida"
import "./Comidas.css"
import Swal from "sweetalert2"
import { Link } from "react-router-dom"
export default function Comidas() {

    const [comidas, setComidas] = useState([])
    const [mostrarFormulario, setMostrarFormulario] = useState(false)
    const [comidaEditar, setComidaEditar] = useState(null)

    async function traerComidas() {
        let respuesta = await fetch("http://localhost:3000/api/comidas")
        let datos = await respuesta.json()
        setComidas(datos)
    }

    async function actualizarListado() {
        await traerComidas()
        setMostrarFormulario(false)
        setComidaEditar(null)
    }
    async function eliminarComida(id) {

    try {
        let token = localStorage.getItem("token")

        let respuesta = await fetch(`http://localhost:3000/api/comidas/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": "Bearer " + token
            }
        })

        let datos = await respuesta.json()
        console.log(datos)

        if (respuesta.ok) {
            Swal.fire({
                title: "¡Comida eliminada!",
                text: datos.mensaje || "El producto se eliminó correctamente",
                icon: "success",
                confirmButtonColor: "#315C4C"
            })

            await traerComidas()

        } else {
            Swal.fire({
                title: "Error",
                text: datos.mensaje || "No fue posible eliminar la comida",
                icon: "error",
                confirmButtonColor: "#315C4C"
            })
        }

    } catch (error) {
        console.log("Ocurrió un error:", error)

        Swal.fire({
            title: "Error de conexión",
            text: "No fue posible conectar con el servidor",
            icon: "warning",
            confirmButtonColor: "#315C4C"
        })
    }
}
    useEffect(() => {
    async function cargarComidas() {
        let respuesta = await fetch("http://localhost:3000/api/comidas")
        let datos = await respuesta.json()
        setComidas(datos)
    }

    cargarComidas()
}, [])

    return (
         <Container className="pagina-comidas">

            <Container className="encabezado-comidas">
                <Link to="/" className="boton-volver">
                    Cerrar Sesión
                </Link>
                <Container>
                    <h1>Gestión de comidas</h1>
                    <p>Administra los productos del restaurante</p>
                </Container>

                <button
                    className="boton-registrar"
                    onClick={() => setMostrarFormulario(!mostrarFormulario)}
                >
                    Registrar producto
                </button>
            </Container>

            {mostrarFormulario && (
                <CrearComida alRegistrar={actualizarListado} />
            )}
            {comidaEditar && (
                <EditarComida
                    key={comidaEditar.Id}
                    comida={comidaEditar}
                    alActualizar={actualizarListado}
                />
            )}

            <Container className="contenedor-tabla">

                <Table responsive hover>
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Precio</th>
                            <th>Categoría</th>
                            <th>Disponibilidad</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {comidas.map((comida) => (
                            <tr key={comida.Id}>
                                <td>{comida.nombre}</td>
                                <td>${comida.precio}</td>
                                <td>{comida.categoria}</td>
                                <td>
                                    {comida.disponible ? "Disponible" : "No disponible"}
                                </td>
                                <td>
                                    <button className="boton-editar" onClick={() => setComidaEditar(comida)}>
                                        Editar
                                    </button>

                                    <button className="boton-eliminar" onClick={() => eliminarComida(comida.Id)} >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Container>
        </Container>

    )
}