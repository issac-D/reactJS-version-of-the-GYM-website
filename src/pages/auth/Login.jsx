import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaEnvelope, FaLock, FaSignInAlt, FaDumbbell } from 'react-icons/fa';
import '../../assets/styles/auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Get the login function from our Global Context
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Call the context function
    // The redirect logic is handled inside AuthContext.jsx
    await login(email, password);
    
    setIsSubmitting(false);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        
        {/* Header */}
        <div className="text-center mb-4">
          <FaDumbbell className="text-info mb-3" size={50} />
          <h1 className="h3 fw-bold mb-1">DBU Gym System</h1>
          <p className="text-muted">Member & Admin Login</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          
          {/* Email Input */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <div className="input-group">
              <span className="input-group-text"><FaEnvelope /></span>
              <input 
                type="email" 
                className="form-control" 
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <div className="input-group">
              <span className="input-group-text"><FaLock /></span>
              <input 
                type="password" 
                className="form-control" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
          </div>
          
          {/* Submit Button */}
          <button 
            type="submit" 
            className="btn btn-info w-100 fw-bold py-2 mb-3"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span>Loading...</span> 
            ) : (
              <span><FaSignInAlt className="me-2" /> Log In</span>
            )}
          </button>

          {/* Footer Links */}
          <div className="text-center">
            <Link to="/forgot-password" className="auth-link d-block mb-2">
              Forgot password?
            </Link>
            <p className="mb-0 text-muted">
              Don't have an account? <Link to="/register" className="auth-link fw-bold">Register</Link>
            </p>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Login;