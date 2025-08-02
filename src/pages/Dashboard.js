// pages/Dashboard.js
import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect based on role with proper paths
  return <Navigate to={user.role === 'staff' ? '/students' : '/grades'} replace />;
};

export default Dashboard;