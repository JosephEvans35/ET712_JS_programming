import './App.css';
import ProductList from './components/productlist';
import { useState } from 'react';
import Cart from './components/cart';


function App() {
  const[cart, setCart] = useState([]);

  {/*find if the product is already in the cart*/}

    const addtoCart = (product) => {
      const existingProduct = cart.find((item) => item.id === product.id);
      if (existingProduct) {
        //if the product is not in the cart, add it with quantity 1
        setCart(
          cart.map((item) =>{
            if (item.id === product.id) {
              return { ...item, quantity: item.quantity + 1 };
            }
            else {
              return item;
            }
          })
        )
      }
      else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
   }
    
  return (
    <div className="App">
      <h1 className='apptitle'>Welcome to Joseph Evans Market</h1>
      <ProductList addtoCart={addtoCart} />
      <Cart cart={cart} />
    </div>
  );
}


export default App;
