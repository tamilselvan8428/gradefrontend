import React, { useState, useEffect } from 'react';
import { Card, Spinner, Alert, Button, Badge } from 'react-bootstrap';
import axios from 'axios';
import GradeList from './GradeList';

const StudentGrades = ({ rollNumber }) => {
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let isMounted = true; // To prevent memory leaks

    const fetchGrades = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const res = await axios.get(`http://localhost:5000/api/grades/${rollNumber}`);
        
        if (isMounted) {
          setGrades(res.data);
          calculateStats(res.data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message || 
            err.message || 
            'Failed to fetch grades'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    const calculateStats = (grades) => {
      if (!grades || grades.length === 0) return;
      
      const total = grades.reduce((sum, grade) => sum + grade.marks, 0);
      const average = total / grades.length;
      const highest = Math.max(...grades.map(g => g.marks));
      const lowest = Math.min(...grades.map(g => g.marks));
      
      setStats({
        average: average.toFixed(2),
        highest,
        lowest,
        totalSubjects: grades.length
      });
    };

    fetchGrades();

    return () => {
      isMounted = false; // Cleanup function
    };
  }, [rollNumber]);

  const handleRefresh = () => {
    setGrades([]);
    setStats(null);
    setLoading(true);
    setError(null);
    // The useEffect will automatically refetch due to state changes
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading grades...</span>
        </Spinner>
        <p>Loading grades for {rollNumber}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="my-4">
        <Alert.Heading>Error Loading Grades</Alert.Heading>
        <p>{error}</p>
        <Button variant="outline-danger" onClick={handleRefresh}>
          Try Again
        </Button>
      </Alert>
    );
  }

  return (
    <Card className="my-4">
      <Card.Header className="d-flex justify-content-between align-items-center">
        <div>
          <h4>Grades for Roll Number: {rollNumber}</h4>
          {stats && (
            <div className="mt-2">
              <Badge bg="info" className="me-2">
                Average: {stats.average}%
              </Badge>
              <Badge bg="success" className="me-2">
                Highest: {stats.highest}%
              </Badge>
              <Badge bg="warning" className="me-2">
                Lowest: {stats.lowest}%
              </Badge>
              <Badge bg="secondary">
                Subjects: {stats.totalSubjects}
              </Badge>
            </div>
          )}
        </div>
        <Button variant="outline-primary" onClick={handleRefresh}>
          Refresh
        </Button>
      </Card.Header>
      <Card.Body>
        {grades.length > 0 ? (
          <GradeList grades={grades} />
        ) : (
          <Alert variant="info">No grades found for this student.</Alert>
        )}
      </Card.Body>
    </Card>
  );
};

export default StudentGrades;