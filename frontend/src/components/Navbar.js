import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { getCartItemsCount } = useCart();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMobileMenu}>
          <span className="logo-icon">🛍️</span>
          E-Commerce
        </Link>
        
        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <div className="nav-links">
            <Link 
              to="/" 
              className={`nav-link ${isActiveLink('/') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              <span className="nav-icon">🏠</span>
              Home
            </Link>
            
            {/* Show Admin link only for logged-in users */}
            {user && (
              <Link 
                to="/admin" 
                className={`nav-link ${isActiveLink('/admin') ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                <span className="nav-icon">⚙️</span>
                Admin
              </Link>
            )}
            
            <Link 
              to="/products" 
              className={`nav-link ${isActiveLink('/products') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              <span className="nav-icon">📦</span>
              Products
            </Link>
            
            <Link 
              to="/cart" 
              className="cart-link nav-link"
              onClick={closeMobileMenu}
            >
              <span className="nav-icon">🛒</span>
              Cart
              <span className="cart-count">{getCartItemsCount()}</span>
            </Link>
          </div>
          
          <div className="nav-auth-section">
            {user ? (
              <div className="user-section">
                <div className="user-info">
                  <span className="user-avatar">👤</span>
                  <span className="user-greeting">Hello, {user.name}</span>
                </div>
                <button 
                  onClick={handleLogout} 
                  className="logout-btn"
                >
                  <span className="btn-icon">🚪</span>
                  Logout
                </button>
              </div>
            ) : (
              <div className="auth-links">
                <Link 
                  to="/login" 
                  className="auth-btn login-btn"
                  onClick={closeMobileMenu}
                >
                  <span className="btn-icon">🔑</span>
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="auth-btn register-btn"
                  onClick={closeMobileMenu}
                >
                  <span className="btn-icon">📝</span>
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-menu-overlay"
          onClick={closeMobileMenu}
        />
      )}
    </nav>
  );
};

export default Navbar;