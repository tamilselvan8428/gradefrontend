import React, { useState } from 'react';
import { Container, Tabs, Tab, Card } from 'react-bootstrap';
import LoginForm from '../components/LoginForm';
import Navbar from '../components/Navbar';

const Login = () => {
  const [key, setKey] = useState('login');

  return (
    <>
      <Navbar />
      <Container className="mt-4">
        <Card>
          <Card.Body>
            <Tabs
              activeKey={key}
              onSelect={(k) => setKey(k)}
              className="mb-3"
            >
              <Tab eventKey="login" title="Login">
                <LoginForm />
              </Tab>
              <Tab eventKey="register" title="Register">
                <LoginForm isRegister={true} />
              </Tab>
            </Tabs>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
};

export default Login;