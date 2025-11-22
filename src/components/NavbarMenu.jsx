import { Navbar, Container, Nav, Form } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";

function ThemeToggle(){
  const toggle = () => {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };
  
  const isDark = document.documentElement.classList.contains("dark");
  
  return (
    <Form.Switch 
      id="darkmode" 
      onChange={toggle} 
      checked={isDark}
      label={
        <span className="d-flex align-items-center gap-2">
          {isDark ? '🌙' : '☀️'} 
          <span>{isDark ? 'Dark' : 'Light'}</span>
        </span>
      } 
    />
  );
}

export default function NavbarMenu(){
  return (
    <Navbar expand="lg" className="border-bottom" style={{background: 'var(--card)'}}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold gradient-text">
          💹 FinanceDash
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="nav" />
        <Navbar.Collapse id="nav">
          <Nav className="me-auto">
            <Nav.Link 
              as={NavLink} 
              to="/currency"
              className="fw-semibold mx-2"
            >
              💱 Currency
            </Nav.Link>
            <Nav.Link 
              as={NavLink} 
              to="/crypto"
              className="fw-semibold mx-2"
            >
              ₿ Crypto
            </Nav.Link>
          </Nav>
          <div className="d-flex align-items-center gap-3">
            <ThemeToggle />
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}