import React, { useContext } from 'react';
import { Container, Card } from 'react-bootstrap';
import AuthContext from '../context/AuthContext';

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <Container className="mt-4">
      <Card>
        <Card.Header as="h3">User Profile</Card.Header>
        <Card.Body>
          <Card.Text>
            <strong>Name:</strong> {user?.student?.name || 'N/A'}<br />
            <strong>Roll Number:</strong> {user?.student?.rollNumber || 'N/A'}<br />
            <strong>Email:</strong> {user?.student?.email || 'N/A'}
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Profile;