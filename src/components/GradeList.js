import React from 'react';
import { Table, Badge } from 'react-bootstrap';

const GradeList = ({ grades }) => {
  if (!grades || grades.length === 0) {
    return <p>No grades found</p>;
  }

  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Subject</th>
          <th>Marks</th>
          <th>Date</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {grades.map((grade) => (
          <tr key={grade.id}>
            <td>{grade.subject}</td>
            <td>{grade.marks}</td>
            <td>{new Date(grade.date).toLocaleDateString()}</td>
            <td>
              <Badge bg={grade.marks >= 40 ? 'success' : 'danger'}>
                {grade.marks >= 40 ? 'Pass' : 'Fail'}
              </Badge>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default GradeList;