import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Home: React.FC = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const reason = params.get('reason');

  const notice = (() => {
    if (reason === 'unauthorized' || reason === 'required') {
      return { text: 'Please sign in to continue.', tone: 'aqua' as const };
    }
    if (reason === 'expired') {
      return { text: 'Your session expired. Please sign in again.', tone: 'red' as const };
    }
    return null;
  })();

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-3xl bg-grey/20 backdrop-blur-sm border border-grey/30 rounded-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white font-Poppins">Welcome to Logic Camp</h1>
          <p className="text-gray-400 mt-2">You need to sign in to continue.</p>
        </div>

        {notice && (
          <div
            className={`mb-6 rounded-lg border p-3 text-sm ${
              notice.tone === 'aqua'
                ? 'border-aqua/40 bg-aqua/10 text-aqua'
                : 'border-red/40 bg-red/10 text-red'
            }`}
          >
            {notice.text}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link to="/admin/login" className="group">
            <div className="w-full bg-aqua text-black font-medium py-3 px-4 rounded-lg text-center transition-colors duration-200 group-hover:bg-aqua/90">
              Sign in as Admin
            </div>
          </Link>

          <Link to="/manager/login" className="group">
            <div className="w-full bg-black/40 border border-grey/40 text-white py-3 px-4 rounded-lg text-center transition-all duration-200 hover:ring-1 hover:ring-blue/50">
              Sign in as Manager
            </div>
          </Link>

          <Link to="/sales/login" className="group">
            <div className="w-full bg-black/40 border border-grey/40 text-white py-3 px-4 rounded-lg text-center transition-all duration-200 hover:ring-1 hover:ring-purple/50">
              Sign in as Sales
            </div>
          </Link>

          <Link to="/closer/login" className="group">
            <div className="w-full bg-black/40 border border-grey/40 text-white py-3 px-4 rounded-lg text-center transition-all duration-200 hover:ring-1 hover:ring-aqua/50">
              Sign in as Closer
            </div>
          </Link>

          <Link to="/support/login" className="group">
            <div className="w-full bg-black/40 border border-grey/40 text-white py-3 px-4 rounded-lg text-center transition-all duration-200 hover:ring-1 hover:ring-blue/50">
              Sign in as Support
            </div>
          </Link>

          <Link to="/tech/login" className="group">
            <div className="w-full bg-black/40 border border-grey/40 text-white py-3 px-4 rounded-lg text-center transition-all duration-200 hover:ring-1 hover:ring-purple/50">
              Sign in as Tech
            </div>
          </Link>
        </div>

        <div className="text-center mt-8 space-y-1">
          <p className="text-gray-400">Not sure which role to use? Contact your administrator.</p>
          <p className="text-gray-400">Don’t have an account? Request access.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;