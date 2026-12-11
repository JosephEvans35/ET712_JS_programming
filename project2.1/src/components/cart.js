import React from 'react';

function Cart({ cart, updateQuantity, removeFromCart }) {
  const total = cart.reduce(
    (sum, item) => sum + (item.priceCents / 100) * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>
      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} className="cart-image" />
                <div className="cart-item-info">
                  <h2>{item.title}</h2>
                  <p>${(item.priceCents / 100).toFixed(2)} each</p>
                  <label>
                    Quantity:
                    <input
                      type="number"
                      min="1"
                      max="99"
                      value={item.quantity}
                      onChange={(event) => {
                        const quantity = Number(event.target.value);
                        if (Number.isInteger(quantity) && quantity >= 1) {
                          updateQuantity(item.id, quantity);
                        }
                      }}
                    />
                  </label>
                </div>
                <div className="cart-item-total">
                  <strong>${((item.priceCents / 100) * item.quantity).toFixed(2)}</strong>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <aside className="cart-summary">
            <h2>Cart Summary</h2>
            <div className="summary-row summary-total">
              <strong>Total</strong>
              <strong>${total.toFixed(2)}</strong>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default Cart;