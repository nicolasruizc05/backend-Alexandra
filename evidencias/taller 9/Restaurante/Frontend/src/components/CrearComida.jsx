import { useState } from "react"
import { Form, Button } from "react-bootstrap"
import Swal from "sweetalert2"
import "./CrearComida.css"

export default function CrearComida({alRegistrar}) {

    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [precio, setPrecio] = useState("")
    const [categoria, setCategoria] = useState("")
    const [imagen, setImagen] = useState("")
    const [disponible, setDisponible] = useState(true)

    async function guardarComida(e) {
        e.preventDefault()

        try {
            let token = localStorage.getItem("token")

            let respuesta = await fetch("http://localhost:3000/api/comidas", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify({
                    nombre,
                    descripcion,
                    precio,
                    categoria,
                    imagen,
                    disponible
                })
            })

            let datos = await respuesta.json()
            console.log(datos)

            if (respuesta.ok) {
                Swal.fire({
                    title: "¡Comida registrada!",
                    text: datos.mensaje || "La comida se creó correctamente",
                    icon: "success",
                    confirmButtonColor: "#315C4C"
                })

                setNombre("")
                setDescripcion("")
                setPrecio("")
                setCategoria("")
                setImagen("")
                setDisponible(true)
                console.log("Registro exitoso, actualizando tabla")
                alRegistrar()

            } else {
                Swal.fire({
                    title: "Error",
                    text: datos.mensaje || "No fue posible registrar la comida",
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

    return (
        <Form onSubmit={guardarComida}>

            <Form.Group className="mb-3">
                <Form.Label>Nombre de la comida</Form.Label>
                <Form.Control
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Descripción</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={3}
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    required
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Precio</Form.Label>
                <Form.Control
                    type="number"
                    min="0"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                    required
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Categoría</Form.Label>
                <Form.Select
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    required
                >
                    <option value="">Selecciona una categoría</option>
                    <option value="Almuerzo">Almuerzo</option>
                    <option value="Bebida">Bebida</option>
                    <option value="Postre">Postre</option>
                </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>URL de la imagen</Form.Label>
                <Form.Control
                    type="url"
                    value={imagen}
                    onChange={(e) => setImagen(e.target.value)}
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Check
                    type="checkbox"
                    label="Comida disponible"
                    checked={disponible}
                    onChange={(e) => setDisponible(e.target.checked)}
                />
            </Form.Group>

            <Button type="submit" variant="success">
                Registrar comida
            </Button>

        </Form>
    )
}