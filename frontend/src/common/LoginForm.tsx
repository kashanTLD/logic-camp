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
    <div className="min-h-screen w-full bg-linear-to-br from-black via-gray to-black flex items-center justify-center p-4 relative" style={{ fontFamily: 'var(--font-Poppins)' }}>
      {/* Background SVG at bottom */}
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 1440 320" 
        className="absolute bottom-0 left-0 w-full z-0"
      >
        <path fill="#ffffff" fill-opacity="1" d="M0,32L80,80C160,128,320,224,480,229.3C640,235,800,149,960,133.3C1120,117,1280,171,1360,197.3L1440,224L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
      </svg>
      
      {/* Login Form */}
      <div className="w-full max-w-sm mx-auto bg-gray/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-gray/30 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-xl font-semibold text-white">{title}</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-5">
            {/* Email Field */}
            <div>
              <label 
                htmlFor="email" 
                className="block text-sm font-medium text-white/90 mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-4 bg-black/40 border-0 rounded-xl focus:ring-2 focus:ring-parrot transition-all duration-200 text-white placeholder-white/50 ${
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
                className="block text-sm font-medium text-white/90 mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 py-4 bg-black/40 border-0 rounded-xl focus:ring-2 focus:ring-parrot transition-all duration-200 text-white placeholder-white/50 ${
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
            className="w-full bg-parrot hover:bg-parrot/90 disabled:bg-gray/50 disabled:cursor-not-allowed text-black font-semibold py-4 px-4 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-parrot focus:ring-offset-2 focus:ring-offset-gray/80 mt-8"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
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