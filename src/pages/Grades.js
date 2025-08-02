// pages/Grades.js
import React, { useContext } from 'react';
import { Container } from 'react-bootstrap';
import Navbar from '../components/Navbar';
import StudentGrades from '../components/StudentGrades';
import AuthContext from '../context/AuthContext';

const Grades = () => {
  const { user } = useContext(AuthContext);

  // Get rollNumber from associated student data
  const rollNumber = user?.student?.rollNumber;

  return (
    <>
      <Navbar />
      <Container className="mt-4">3+
        {rollNumber ? (
          <StudentGrades rollNumber={rollNumber} />
        ) : (
          <div className="alert alert-warning">loading
          </div>
        )}
      </Container>
    </>
  );
};

export default Grades;