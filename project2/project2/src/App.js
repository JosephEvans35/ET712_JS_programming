import { useState } from 'react';
import './App.css';
import { comicsData, mangaData } from './data/products';

const MAX_QUANTITY = 9;

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, change) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.min(item.quantity + change, MAX_QUANTITY) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
  };

  const renderCatalog = (title, id, products) => (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      <div>
        {products.map((product) => (
          <article key={product.id}>
            <img src={product.image} alt={`Cover of ${product.title}`} />
            <h3>{product.title}</h3>
            <p>{product.shortDesc}</p>
            <p>By {product.author} · {product.pages} pages</p>
            <p>${product.price.toFixed(2)}</p>
            <button type="button" onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </article>
        ))}
      </div>
    </section>
  );

  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div id="home">
      <header>
        <nav aria-label="Main navigation">
          <a href="#home"><strong>Panel &amp; Page</strong></a>
          <a href="#comics">Comics</a>
          <a href="#manga">Manga</a>
          <a href="#cart">My Cart ({cartItemCount})</a>
        </nav>
        <h1>Comics &amp; Manga</h1>
        <p>Find your next favorite story, one volume at a time.</p>
      </header>

      <main>
        {renderCatalog('Comics', 'comics', comicsData)}
        {renderCatalog('Manga', 'manga', mangaData)}

        <section id="cart" aria-labelledby="cart-heading">
          <h2 id="cart-heading">My Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty. Add a comic or manga to get started.</p>
          ) : (
            <>
              {cart.map((item) => (
                <article key={item.id}>
                  <h3>{item.title}</h3>
                  <p>${item.price.toFixed(2)} each</p>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, -1)}
                    aria-label={`Decrease ${item.title} quantity`}
                  >
                    −
                  </button>
                  <span aria-live="polite"> {item.quantity} </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, 1)}
                    disabled={item.quantity === MAX_QUANTITY}
                    aria-label={`Increase ${item.title} quantity`}
                  >
                    +
                  </button>
                  <button type="button" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </article>
              ))}
              <p><strong>Total: ${cartTotal.toFixed(2)}</strong></p>
            </>
          )}
        </section>
      </main>

      <footer>
        <p>Panel &amp; Page · A little shop for comic and manga fans.</p>
      </footer>
    </div>
  );
}

export default App;
