import React, { useState } from 'react';

interface LoginFormProps {
  onSubmit?: (email: string, password: string) => void;
  isLoading?: boolean;
  title?: string;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, isLoading = false, title = "Login" }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validateForm = () => {
    const newErrors = { email: '', password: '' };
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return !newErrors.email && !newErrors.password;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm() && onSubmit) {
      onSubmit(email, password);
    }
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-black via-green to-black flex items-center justify-center p-4 relative" style={{ fontFamily: 'var(--font-Poppins)' }}>
      {/* Background SVG at bottom */}
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 1440 320" 
        className="absolute bottom-0 left-0 w-full z-0"
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--color-green)" />
            <stop offset="100%" stopColor="var(--color-pink)" />
          </linearGradient>
        </defs>
        <path fill="url(#waveGradient)" d="M0,32L80,80C160,128,320,224,480,229.3C640,235,800,149,960,133.3C1120,117,1280,171,1360,197.3L1440,224L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
      </svg>
      
      {/* Login Form */}
      <div className="w-full max-w-sm mx-auto bg-linear-to-br from-black/90 via-green/80 to-black/90 backdrop-blur-sm rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl p-8 shadow-2xl border border-green/30 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-xl font-semibold text-pink">{title}</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-5">
            {/* Email Field */}
            <div>
              <label 
                htmlFor="email" 
                className="block text-sm font-medium text-cream/90 mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-4 bg-black/40 border-0 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg focus:ring-2 focus:ring-green transition-all duration-200 text-cream placeholder-cream/50 ${
                  errors.email 
                    ? 'ring-2 ring-red-500' 
                    : ''
                }`}
                placeholder="example@site.com"
                disabled={isLoading}
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-400">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-medium text-cream/90 mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 py-4 bg-black/40 border-0 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg focus:ring-2 focus:ring-green transition-all duration-200 text-cream placeholder-cream/50 ${
                  errors.password 
                    ? 'ring-2 ring-red-500' 
                    : ''
                }`}
                placeholder="Minimum 6 characters"
                disabled={isLoading}
              />
              {errors.password && (
                <p className="mt-2 text-sm text-red-400">{errors.password}</p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green hover:bg-green/90 disabled:bg-black/50 disabled:cursor-not-allowed text-cream font-semibold py-4 px-4 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green focus:ring-offset-2 focus:ring-offset-black/80 mt-8"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-cream mr-2"></div>
                Signing In...
              </div>
            ) : (
              'Login'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;