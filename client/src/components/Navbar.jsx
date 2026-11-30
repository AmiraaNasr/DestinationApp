import { Navbar as BsNavbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <BsNavbar bg="white" expand="lg" className="border-bottom shadow-sm py-3">
      <Container>
        {/* Brand name linking to Home */}
        <BsNavbar.Brand as={Link} to="/" className="fw-bold text-primary fs-4">
          TravelTime
        </BsNavbar.Brand>

        <BsNavbar.Toggle aria-controls="main-navbar" />

        <BsNavbar.Collapse id="main-navbar">
          <Nav className="ms-auto gap-2">
            <Nav.Link as={Link} to="/" className="fw-medium">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/destinations" className="fw-medium">
              Destinations
            </Nav.Link>
            <Nav.Link as={Link} to="/about" className="fw-medium">
              About
            </Nav.Link>
            <Nav.Link as={Link} to="/contact" className="fw-medium">
              Contact
            </Nav.Link>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}

export default Navbar;
