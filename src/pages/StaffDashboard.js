import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import Navbar from '../components/Navbar';
import AddStudent from '../components/AddStudent';
import AddGrade from '../components/AddGrade';

const StaffDashboard = () => {
  return (
    <>
      <Navbar />
      <Container className="mt-4">
        <Row>
          <Col md={6}>
            <Card className="mb-4">
              <Card.Body>
                <Card.Title>Add New Student</Card.Title>
                <AddStudent />
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="mb-4">
              <Card.Body>
                <Card.Title>Add Grade</Card.Title>
                <AddGrade />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default StaffDashboard;