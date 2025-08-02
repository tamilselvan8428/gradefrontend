import React from 'react';
import { Container, Card } from 'react-bootstrap';
import Navbar from '../components/Navbar';

const Home = () => {
  return (
    <>
      <Navbar />
      <Container className="mt-4">
        <Card>
          <Card.Body>
            <Card.Title>Welcome to Student Grade Tracker</Card.Title>
            <Card.Text>
              This application allows staff to manage student grades and students to view their own grades.
            </Card.Text>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
};

export default Home;