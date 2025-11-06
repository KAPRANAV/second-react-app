import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand>React Info</Navbar.Brand>
        <Nav className="me-auto">
          <Link style={{textDecoration : 'none'}} className="text-light me-3" to="/">Home</Link>
          <Link style={{textDecoration : 'none'}} className="text-light me-3" to="/about">About</Link>
          <Link style={{textDecoration : 'none'}} className="text-light me-3" to="/features">Features</Link>
          <Link style={{textDecoration : 'none'}} className="text-light" to="/contact">Contact</Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default Header
