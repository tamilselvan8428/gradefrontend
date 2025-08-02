import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import axios from 'axios';

const AddGrade = ({ onGradeAdded }) => {
  const [formData, setFormData] = useState({
    rollNumber: '',
    subject: '',
    marks: ''
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setError(null);
  setSuccess(null);
  setLoading(true);
  
  try {
    console.log('Submitting grade:', formData); // Debug log
    
    const res = await axios.post('http://localhost:5000/api/grades', {
      rollNumber: formData.rollNumber,
      subject: formData.subject,
      marks: parseFloat(formData.marks)
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    console.log('Grade added successfully:', res.data); // Debug log
    setSuccess('Grade added successfully');
    setFormData({ rollNumber: '', subject: '', marks: '' });
    if (onGradeAdded) onGradeAdded(res.data);
  } catch (err) {
    console.error('Full error object:', err); // Log entire error
    console.error('Error response:', err.response); // Detailed API error
    
    const errorMessage = err.response?.data?.message || 
                       err.response?.data?.error || 
                       err.message || 
                       'Failed to add grade. Please try again.';
    setError(errorMessage);
  } finally {
    setLoading(false);
  }
};
  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}
      
      <Form.Group className="mb-3">
        <Form.Label>Roll Number</Form.Label>
        <Form.Control
          type="text"
          name="rollNumber"
          value={formData.rollNumber}
          onChange={handleChange}
          required
        />
      </Form.Group>
      
      <Form.Group className="mb-3">
        <Form.Label>Subject</Form.Label>
        <Form.Control
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
        />
      </Form.Group>
      
      <Form.Group className="mb-3">
        <Form.Label>Marks</Form.Label>
        <Form.Control
          type="number"
          name="marks"
          min="0"
          max="100"
          step="0.01"
          value={formData.marks}
          onChange={handleChange}
          required
        />
      </Form.Group>
      
      <Button variant="primary" type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Grade'}
      </Button>
    </Form>
  );
};

export default AddGrade;