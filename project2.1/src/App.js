import './App.css';
import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/navbar';
import Home from './components/home';
import About from './components/about';
import Cart from './components/cart';
import products from './data/products';

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
  }

  function updateQuantity(productId, quantity) {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart((items) =>
      items.map((item) => item.id === productId ? { ...item, quantity } : item)
    );
  }

  function removeFromCart(productId) {
    setCart((items) => items.filter((item) => item.id !== productId));
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <BrowserRouter>
      <div className="App">
        <Navbar cartCount={cartCount} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home products={products} onAddToCart={addToCart} />} />
            <Route path="/comics" element={
              <Home
                products={products.filter((product) => product.type === 'comic')}
                heading="Comics"
                onAddToCart={addToCart}
              />
            } />
            <Route path="/cart" element={
              <Cart
                cart={cart}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
              />
            } />
            <Route path="/about" element={<About />} />
            <Route path="*" element={
              <div className="notfound-container">
                <div className="notfound-card">
                  <h1>404</h1>
                  <h2>Page Not Found</h2>
                </div>
              </div>
            } />
          </Routes>
        </main>
        <footer className="footer">
          <p>Jay's Comic Store</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
