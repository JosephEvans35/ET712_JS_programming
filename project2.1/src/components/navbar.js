import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ cartCount }) {
  const navbarStyle = {
    backgroundImage: "url('https://images.unsplash.com/photo-8SeJUmfahu0-unsplash')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <nav className="navbar" aria-label="Main navigation" style={navbarStyle}>
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Jay's Comic Store
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-links">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-links">About</Link>
          </li>
          <li className="nav-item">
            <Link to="/cart" className="nav-links" aria-label={`Go to Cart, ${cartCount} items`}>
              Cart ({cartCount})
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
