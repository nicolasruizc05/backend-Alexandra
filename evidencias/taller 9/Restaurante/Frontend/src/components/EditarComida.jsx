import { useState } from "react"
import { Form, Button, Container } from "react-bootstrap"
import Swal from "sweetalert2"

export default function EditarComida({ comida, alActualizar }) {

    const [nombre, setNombre] = useState(comida.nombre)
    const [descripcion, setDescripcion] = useState(comida.descripcion)
    const [precio, setPrecio] = useState(comida.precio)
    const [categoria, setCategoria] = useState(comida.categoria)
    const [imagen, setImagen] = useState(comida.imagen || "")
    const [disponible, setDisponible] = useState(comida.disponible)
    async function actualizarComida(e) {
    e.preventDefault()

    try {
        let token = localStorage.getItem("token")

        let respuesta = await fetch(`http://localhost:3000/api/comidas/${comida.Id}`, {
            method: "PUT",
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
                title: "¡Comida actualizada!",
                text: datos.mensaje || "Los cambios se guardaron correctamente",
                icon: "success",
                confirmButtonColor: "#315C4C"
            })

            await alActualizar()

        } else {
            Swal.fire({
                title: "Error",
                text: datos.mensaje || "No fue posible actualizar la comida",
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
        <Container className="contenedor-editar-comida">

            <h2>Editar comida</h2>
            <p>Modifica la información del producto seleccionado</p>

            <Form onSubmit={actualizarComida}>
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
                    Guardar cambios
                </Button>
            </Form>
        </Container>
    )
}