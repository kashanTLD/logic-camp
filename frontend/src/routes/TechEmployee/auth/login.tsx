import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import LoginForm from '../../../common/LoginForm';

const TechEmployeeLogin: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = React.useState(false);

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Use the proper login credentials format
      const credentials = { email, password };
      await login(credentials);
      navigate('/tech-employee/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoginForm 
      title="Tech Employee Login"
      onSubmit={handleLogin}
      isLoading={isLoading}
    />
  );
};

export default TechEmployeeLogin;