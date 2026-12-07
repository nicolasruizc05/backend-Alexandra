import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import './Home.css'
export default function Home(){
    return(
        <Container className="pagina-inicio">
            <header className="barra-navegacion">
                <Container className="contenedor navegacion-contenido">
                    <Link to="/" className="nombre-restaurante">Restaurante Ruiz</Link>
                    <nav className="enlaces-navegacion">
                        <Link to="/login">Iniciar sesión</Link>
                        <Link to="/register" className="boton boton-pequeno">Registrarse</Link>
                    </nav>
                </Container>
            </header>
            <main className="contenedor">
                <section className="seccion-presentacion">
                    <Container className="contenido-presentacion">
                        <span className="etiqueta">SISTEMA DE GESTION DE COMIDAS</span>
                        <h1>Disfruta de la mejor comida de Popayán</h1>
                    </Container>
                    <Container className="acciones-presentacion">
                        <Link to="/login" className="boton">Comenzar</Link>
                        <Link to="/register" className="enlace-secundario">Crear una cuenta</Link>
                    </Container>
                </section>
            </main>
            <footer className="pie-pagina">
                <p>© 2026 Restaurante Ruiz - Sistema de Gestion de Comidas</p>
            </footer>
        </Container>
    )
}