import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { useContext } from 'react';

const CustomNavbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          Grade Tracker
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {user && user.role === 'staff' && (
              <>
                <Nav.Link onClick={() => navigate('/staff')}>Dashboard</Nav.Link>
                <Nav.Link onClick={() => navigate('/students')}>Students</Nav.Link>
              </>
            )}
            {user && user.role === 'student' && (
              <Nav.Link onClick={() => navigate('/grades')}>My Grades</Nav.Link>
            )}
          </Nav>
          <Nav>
            {user ? (
              <Button variant="outline-light" onClick={logout}>
                Logout
              </Button>
            ) : (
              <Button variant="outline-light" onClick={() => navigate('/login')}>
                Login
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;