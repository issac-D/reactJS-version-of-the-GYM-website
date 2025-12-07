import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { FaDumbbell, FaSignOutAlt, FaUser, FaChartLine } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Determine dashboard path based on role
  const dashboardPath = user?.role === 'admin' ? '/admin/dashboard' : '/user/dashboard';

  return (
    <nav className="navbar navbar-expand-lg sticky-top shadow-sm" style={{ backgroundColor: 'var(--nav-bg)' }}>
      <div className="container">
        {/* Brand Logo */}
        <Link className="navbar-brand fw-bold fs-4" to="/">
          <span className="text-info"><FaDumbbell className="me-2 mb-1" />DBU</span> Gym
        </Link>

        {/* Mobile Toggle Button */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            
            {/* Conditional Links based on Auth */}
            {user ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link fw-bold" to={dashboardPath}>
                    <FaChartLine className="me-1" /> Dashboard
                  </Link>
                </li>
                <li className="nav-item ms-lg-2">
                  <button 
                    onClick={() => { logout(); }} 
                    className="btn btn-outline-danger btn-sm rounded-pill px-3"
                  >
                    <FaSignOutAlt className="me-1" /> Logout
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item ms-lg-2">
                <Link to="/login" className="btn btn-outline-info btn-sm px-4 fw-bold">
                  Login / Register
                </Link>
              </li>
            )}

            {/* Theme Toggle (Always visible) */}
            <li className="nav-item ms-3 border-start ps-3">
              <ThemeToggle />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;