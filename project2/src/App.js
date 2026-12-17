// Load the application-wide CSS styles.
import './App.css';
// Import React and useState for local cart state.
import React, { useState } from 'react';
// Import the components that enable browser-based routing.
import { BrowserRouter, Route, Routes } from 'react-router-dom';
// Import the navigation bar shown on every page.
import Navbar from './components/navbar';
// Import the reusable catalog page.
import Home from './components/home';
// Import the manga-only catalog page.
import Manga from './components/manga';
// Import the About page.
import About from './components/about';
// Import the cart page.
import Cart from './components/cart';
// Import the product array used to populate the catalog.
import products from './data/products';

// Define the application's root component.
function App() {
  // Store cart items and a setter function in React state.
  const [cart, setCart] = useState([]);

  // Add a product to the cart or increment its existing quantity.
  function addToCart(product) {
    setCart((items) => {
      // Find whether this product already exists in the cart.
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        // Copy all items and increase only the matching item's quantity.
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Append a new cart item with an initial quantity of one.
      return [...items, { ...product, quantity: 1 }];
    });
  }

  // Update the quantity of a specific cart item.
  function updateQuantity(productId, quantity) {
    // Remove the item when its quantity would fall below one.
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    // Copy the cart and replace only the matching item's quantity.
    setCart((items) =>
      items.map((item) => item.id === productId ? { ...item, quantity } : item)
    );
  }

  // Remove a specific item from the cart.
  function removeFromCart(productId) {
    setCart((items) => items.filter((item) => item.id !== productId));
  }

  // Sum the quantities of all cart items for the navbar badge.
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Render the app layout and URL-matched pages.
  // BrowserRouter enables URL-based routing for the elements below.
  return (
    <BrowserRouter>
      {/* Apply the App CSS class to the complete page wrapper. */}
      <div className="App">
        {/* Render the navbar and provide the current cart count. */}
        <Navbar cartCount={cartCount} />
        {/* Create the area that contains the routed page content. */}
        <main className="main-content">
          {/* Render only routes that match the current URL. */}
          <Routes>
            {/* Render comics only at the root URL. */}
            <Route path="/" element={
              <Home
                products={products.filter((product) => product.type === 'comic')}
                heading="Comics"
                onAddToCart={addToCart}
              />
            } />
            {/* Render only products whose type is comic at the /comics URL. */}
            <Route path="/comics" element={
              <Home
                products={products.filter((product) => product.type === 'comic')}
                heading="Comics"
                onAddToCart={addToCart}
              />
            } />
            {/* Render manga products using the shared catalog layout. */}
            <Route path="/manga" element={
              <Manga products={products} onAddToCart={addToCart} />
            } />
            {/* Render the cart and pass its state and update functions. */}
            <Route path="/cart" element={
              <Cart
                cart={cart}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
              />
            } />
            {/* Render the About component at /about. */}
            <Route path="/about" element={<About />} />
            {/* Render a fallback 404 card for unmatched URLs. */}
            <Route path="*" element={
              <div className="notfound-container">
                <div className="notfound-card">
                  {/* Display the numeric 404 status. */}
                  <h1>404</h1>
                  {/* Explain that the requested page does not exist. */}
                  <h2>Page Not Found</h2>
                </div>
              </div>
            } />
          </Routes>
        </main>
        {/* Render the page footer. */}
        <footer className="footer">
          {/* Display the store name in the footer. */}
          <p>Jay's Comic Store</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

// Export App for rendering as the root React component.
export default App;
