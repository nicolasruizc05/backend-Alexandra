import { Container, Navbar } from "react-bootstrap"

export default function Home(){
    return(
        <Navbar bg="success" variant='dark'>
        <Container>
          <Navbar.Brand>Restaurante</Navbar.Brand>
        </Container>
      </Navbar>
    )
}