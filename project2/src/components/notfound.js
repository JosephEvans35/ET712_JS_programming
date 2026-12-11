import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="notfound-container" aria-labelledby="notfound-title">
      <div className="notfound-card">
        <h1>404</h1>
        <h2 id="notfound-title">Page Not Found</h2>
        <p>The page you are looking for is not part of this catalog.</p>
        <Link to="/" className="home-btn">Return to Home</Link>
      </div>
    </section>
  );
}

export default NotFound;
