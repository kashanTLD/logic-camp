import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from "../../../common/LoginForm";
import { useAuth } from "../../../contexts/AuthContext";

const SupportLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // Support team login - the role will be determined by the backend based on user data
      await login({ email, password });
      
      // Redirect to support dashboard on successful login
      navigate('/support/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {/* Error Toast */}
      {error && (
        <div className="fixed top-4 right-4 bg-red-500/90 backdrop-blur-sm text-white px-6 py-3 rounded-xl shadow-2xl z-50 border border-red-400/30">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        </div>
      )}
      
      {/* Support Team Login Form */}
      <LoginForm
        title="Support Team Login"
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </div>
  );
};

export default SupportLogin;