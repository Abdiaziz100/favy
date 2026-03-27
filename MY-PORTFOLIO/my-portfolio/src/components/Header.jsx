import React, { useState } from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';

const Header = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Navbar expand="lg" expanded={expanded} className="navbar-custom py-3" fixed="top">
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-3">
          Abdiaziz Portfolio
        </Navbar.Brand>
        <Navbar.Toggle 
          aria-controls="basic-navbar-nav" 
          onClick={() => setExpanded(!expanded)}
        />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home" className="nav-link-custom me-3" onClick={() => setExpanded(false)}>
              🏠 Home
            </Nav.Link>
            <Nav.Link href="#about" className="nav-link-custom me-3" onClick={() => setExpanded(false)}>
              👤 About
            </Nav.Link>
            <Nav.Link href="#skills" className="nav-link-custom me-3" onClick={() => setExpanded(false)}>
              ⭐ Skills
            </Nav.Link>
            <Nav.Link href="#projects" className="nav-link-custom me-3" onClick={() => setExpanded(false)}>
              💻 Projects
            </Nav.Link>
            <Nav.Link href="#contact" className="nav-link-custom" onClick={() => setExpanded(false)}>
              📧 Contact
            </Nav.Link>
          </Nav>
          <Button 
            href="#contact" 
            className="btn btn-primary-custom ms-3 d-none d-lg-block"
            onClick={() => setExpanded(false)}
          >
            Let's Talk
          </Button>
          <div className="d-flex gap-2 d-none d-md-flex ms-3">
            <a href="https://github.com/Abdiaziz100" className="social-icon fs-4 text-dark" title="View GitHub" target="_blank" rel="noopener noreferrer">
              📂
            </a>
            <a href="https://www.linkedin.com/in/abdiaziz-mahat-ali-9b85913a4" className="social-icon fs-4 text-dark" title="LinkedIn" target="_blank" rel="noopener noreferrer">
              💼
            </a>
            <a href="#" className="social-icon fs-4 text-dark" title="Twitter" rel="noopener noreferrer">
              🐦
            </a>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
