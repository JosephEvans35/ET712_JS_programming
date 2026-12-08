import './App.css';
import ProductList from './components/productlist';
import { useState } from 'react';
import Cart from './components/cart';


function App() {
  const [cart, setCart] = useState([]);
  const maxQuantity = 9;

  const addtoCart = (product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find((item) => item.id === product.id);
      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, maxQuantity) }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, change) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(0, Math.min(item.quantity + change, maxQuantity)) }
          : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
  };

  const resetCart = () => {
    setCart([]);
  };

  return (
    <div className="App">
      <h1 className='apptitle'>Welcome to Joseph Evans Market</h1>
      <ProductList addtoCart={addtoCart} />
      <Cart
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        resetCart={resetCart}
      />
    </div>
  );
}


export default App;
