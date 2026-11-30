import { Navbar as BsNavbar, Nav, Container } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  return (
    <BsNavbar expand="lg" className="warm-navbar py-3">
      <Container>
        {/* Brand with plane icon */}
        <BsNavbar.Brand as={Link} to="/" style={{ color: '#f97316', fontWeight: 700, fontSize: '1.5rem' }}>
          ✈️ TravelTime
        </BsNavbar.Brand>

        <BsNavbar.Toggle aria-controls="main-navbar" />

        <BsNavbar.Collapse id="main-navbar">
          <Nav className="ms-auto gap-1">
            <Nav.Link
              as={Link}
              to="/"
              className={location.pathname === '/' ? 'active' : ''}
            >
              🏠 Home
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/destinations"
              className={location.pathname === '/destinations' ? 'active' : ''}
            >
              🌍 Destinations
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/about"
              className={location.pathname === '/about' ? 'active' : ''}
            >
              ℹ️ About
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/contact"
              className={location.pathname === '/contact' ? 'active' : ''}
            >
              📩 Contact
            </Nav.Link>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}

export default Navbar;
