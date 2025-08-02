import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      const decoded = jwtDecode(token);
      setUser(decoded);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    setLoading(false);
  }, [token]);

  const register = async (username, password, role, studentData) => {
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        username,
        password,
        role,
        ...(role === 'student' && studentData)
      });

      if (response.data.success) {
        return true;
      }
      return false;
    } catch (error) {
      console.error('Registration error:', error);
      throw error.response?.data?.message || 'Registration failed';
    }
  };

const login = async (username, password) => {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      username: username.trim(), // Trim whitespace
      password: password.trim()  // Trim whitespace
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (response.data.success) {
      localStorage.setItem('token', response.data.token);
      setToken(response.data.token);
      // Redirect based on role
      const redirectPath = response.data.role === 'staff' ? '/dashboard' : '/';
      navigate(redirectPath);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Login error details:', {
      error: error.response?.data,
      status: error.response?.status,
      config: error.config
    });
    throw error.response?.data?.message || 'Invalid username or password';
  }
};
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      register, 
      login, 
      logout, 
      loading 
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;