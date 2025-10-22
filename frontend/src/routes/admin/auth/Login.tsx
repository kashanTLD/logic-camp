import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from "../../../common/LoginForm";
import { useAuth } from "../../../contexts/AuthContext";

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      await login({ email, password });
      // Redirect to admin dashboard on successful login
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {error && (
        <div className="fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50">
          {error}
        </div>
      )}
      <LoginForm
        title="Admin Login"
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </div>
  );
};

export default Login