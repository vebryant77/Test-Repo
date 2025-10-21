import {Navbar, Containe, Nav, Container, NavbarBrand} from "react-bootstrap"
const NavigationBar = () => {
    return(
    <div>
    <Navbar bg="blue">
        <Container>
            <Navbar.Brand>FILMMMM</Navbar.Brand>
            <Nav>
            <Nav.Link>Trending</Nav.Link>
            <Nav.Link>Trending</Nav.Link>
            </Nav>
        </Container>
    </Navbar>
    </div>
    )
}

export default NavigationBar