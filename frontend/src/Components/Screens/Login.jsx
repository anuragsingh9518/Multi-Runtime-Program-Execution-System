import React, { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { UsedContext } from '../App';
import { FiUser, FiLock } from 'react-icons/fi';

function Login() {
  const { dispatch } = useContext(UsedContext);
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const loginUser = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (res.status === 400 || !data) {
        toast.error('Please Enter Valid Inputs');
      } else if (res.status === 401) {
        toast.error("First Register Yourself");
      } else if (res.status === 402) {
        toast.error("Wrong Password.");
      } else if (res.status === 403) {
        toast.error("Please Fill The Details");
      } else {
        dispatch({ type: 'USER', payload: true });
        toast.success("Login Successful");
        navigate('/');
      }
    } catch (error) {
      toast.error("Something went wrong. Is the server running?");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="glass-panel p-8 md:p-12 w-full max-w-md relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>

        <h2 className="text-3xl font-bold text-white mb-2 text-center">Welcome Back</h2>
        <p className="text-gray-400 text-center mb-8">Sign in to continue coding</p>

        <form className="space-y-6" onSubmit={loginUser}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Username</label>
            <div className="relative">
              <input
                type="text"
                className="glass-input w-full pl-10"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <FiUser className="absolute left-3 top-3 text-gray-400" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Password</label>
            <div className="relative">
              <input
                type="password"
                className="glass-input w-full pl-10"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <FiLock className="absolute left-3 top-3 text-gray-400" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full glass-button bg-blue-600/20 hover:bg-blue-600/40 text-white font-bold py-3 mt-4 disabled:opacity-50 disabled:cursor-not-allowed border-blue-500/30 hover:border-blue-500/50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          Don't have an account?{' '}
          <NavLink to="/register" className="text-blue-400 hover:text-blue-300 font-medium hover:underline">
            Create Account
          </NavLink>
        </div>
      </div>
    </div>
  )
}

export default Login