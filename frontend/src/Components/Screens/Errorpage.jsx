import React from 'react';
import { NavLink } from 'react-router-dom';

function Errorpage() {
  return (
    <div className="flex items-center justify-center min-h-[80vh] p-4">
      <div className="glass-panel p-10 md:p-16 text-center max-w-2xl relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>

        <h1 className="text-9xl font-bold text-white/10 mb-4 select-none">404</h1>

        <div className="relative z-10 -mt-16">
          <h2 className="text-3xl font-bold text-white mb-4">Page Not Found</h2>
          <p className="text-gray-400 mb-8 text-lg">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>

          <NavLink to="/">
            <button className="glass-button bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-xl shadow-lg border-white/20">
              Back to Home
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default Errorpage;


