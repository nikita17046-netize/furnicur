import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="logo-wrapper small">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" fill="none">
                <path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 21V9h6v12"></path>
              </svg>
            </div>
            <div className="logo-text">
              <span className="logo-main">RANNADE</span>
              <span className="logo-sub">BUILDMART</span>
            </div>
          </div>
          <p>Premium building materials for every space.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/products">Products</Link>
        </div>
        <div>
          <h4>Products</h4>
          <Link to="/products#steel">Steel</Link>
          <Link to="/products#cement">Cement</Link>
          <Link to="/products#tiles">Tiles</Link>
          <Link to="/products#marble">Marble</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>info@rannadebuildmart.com</p>
          <p>+91 98765 43210</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Rannade Buildmart — All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
