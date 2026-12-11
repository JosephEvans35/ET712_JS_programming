import './App.css';
import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import About from './components/about';
import Home from './components/home';
import Navbar from './components/navbar';
import NotFound from './components/notfound';
import Cart from './components/cart';
import products from './data/products';

function App() {
  const [cart, setCart] = useState([]);
  const comicProducts = products.filter((product) => product.type === 'comic');
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  function addToCart(product, quantity) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return currentCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...currentCart, { product, quantity }];
    });
  }

  function updateCartQuantity(productId, quantity) {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) return;

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }

  function removeFromCart(productId) {
    setCart((currentCart) => currentCart.filter((item) => item.product.id !== productId));
  }

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="App">
        <Navbar cartCount={cartCount} />
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={<Home catalogProducts={products} onAddToCart={addToCart} />}
            />
            <Route
              path="/comics"
              element={
                <Home
                  catalogProducts={comicProducts}
                  heading="Explore Comics"
                  onAddToCart={addToCart}
                />
              }
            />
            <Route
              path="/cart"
              element={
                <Cart
                  items={cart}
                  onQuantityChange={updateCartQuantity}
                  onRemove={removeFromCart}
                />
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>Panels &amp; Pages — comic and manga adventures.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
