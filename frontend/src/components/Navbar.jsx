import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🤝</span>
          <span className="logo-text">KindKart</span>
        </Link>

        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/items" className="nav-link">
              Browse Items
            </Link>
          </li>
          {isAuthenticated && (
            <>
              <li className="nav-item">
                <Link to="/donate" className="nav-link">
                  Donate Item
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/my-donations" className="nav-link">
                  My Donations
                </Link>
              </li>
            </>
          )}
        </ul>

        <div className="nav-auth">
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="nav-username">
                👤 {user?.name}
              </Link>
              <button onClick={handleLogout} className="btn btn-outline">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
