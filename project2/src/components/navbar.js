// Import React to support JSX syntax.
import React from 'react';
// Import Link for navigation without refreshing the browser.
import { Link } from 'react-router-dom';

// Define the navbar component and receive the cart item count as a prop.
function Navbar({ cartCount }) {
  // Create the inline style object for the navbar background.
  const navbarStyle = {
    // Set the navbar background image URL.
    backgroundImage: "url('https://images.unsplash.com/photo-8SeJUmfahu0-unsplash')",
    // Make the image cover the navbar area.
    backgroundSize: 'cover',
    // Center the background image.
    backgroundPosition: 'center',
  };

  // Render the navigation markup.
  // The nav element contains the accessible site navigation.
  return (
    <nav className="navbar" aria-label="Main navigation" style={navbarStyle}>
      {/* Group the logo and navigation menu in a container. */}
      <div className="nav-container">
        {/* Link the store name to the home route. */}
        <Link to="/" className="nav-logo">
          Jay's Comic Store
        </Link>
        {/* Create an unordered list for the navigation links. */}
        <ul className="nav-menu">
          {/* Add the home link as a list item. */}
          <li className="nav-item">
            <Link to="/" className="nav-links">Comics</Link>
          </li>
          {/* Add the About page link as a list item. */}
          <li className="nav-item">
            <Link to="/about" className="nav-links">About</Link>
          </li>
          
          <li className="nav-item">
            <Link to="/manga" className="nav-links">Manga</Link>
          </li>
          {/* Add the cart link and display the live item count. */}
          <li className="nav-item">
            <Link to="/cart" className="nav-links">
              Cart ({cartCount})
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

// Export Navbar so App can render it.
export default Navbar;
