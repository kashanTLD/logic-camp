import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import LoginForm from '../../../common/LoginForm';

const SalesLogin: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      await login({ email, password });
      navigate('/sales/dashboard');
    } catch (error) {
      console.error('Login error:', error);
      // Handle error - could show error message in UI
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoginForm 
      onSubmit={handleLogin}
      isLoading={isLoading}
      title="Sales Agent Login"
    />
  );
};

export default SalesLogin;