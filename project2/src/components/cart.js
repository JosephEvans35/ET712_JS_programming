// Import React to support JSX syntax.
import React from 'react';

// Define the cart page and receive cart data plus update callbacks.
function Cart({ cart, updateQuantity, removeFromCart }) {
  // Calculate the cart total from each item's cents price and quantity.
  const total = cart.reduce(
    (sum, item) => sum + (item.priceCents / 100) * item.quantity,
    0
  );

  // Render the cart page.
  return (
    <div className="cart-container">
      {/* Display the page heading. */}
      <h1>Shopping Cart</h1>
      {/* Show an empty message or the populated cart layout. */}
      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="cart-layout">
          {/* Render the list of cart items on the left. */}
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                {/* Show the item's image and title as alt text. */}
                <img src={item.image} alt={item.title} className="cart-image" />
                {/* Group the item's title, price, and quantity control. */}
                <div className="cart-item-info">
                  {/* Display the item title. */}
                  <h2>{item.title}</h2>
                  {/* Convert cents to dollars and show the unit price. */}
                  <p>${(item.priceCents / 100).toFixed(2)} each</p>
                  {/* Label and render the quantity input. */}
                  <label>
                    Quantity:
                    {/* Accept quantity changes as a number input. */}
                    <input
                      type="number"
                      min="1"
                      max="99"
                      value={item.quantity}
                      onChange={(event) => {
                        // Convert the entered text to a numeric value.
                        const quantity = Number(event.target.value);
                        // Only update valid whole quantities within the allowed range.
                        if (Number.isInteger(quantity) && quantity >= 1) {
                          updateQuantity(item.id, quantity);
                        }
                      }}
                    />
                  </label>
                </div>
                {/* Show the item's extended price and remove control. */}
                <div className="cart-item-total">
                  {/* Multiply unit price by quantity and format dollars. */}
                  <strong>${((item.priceCents / 100) * item.quantity).toFixed(2)}</strong>
                  {/* Call the remove callback for this item when clicked. */}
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
          {/* Render the cart summary in a side panel. */}
          <aside className="cart-summary">
            {/* Show the summary heading. */}
            <h2>Cart Summary</h2>
            {/* Display the final computed total. */}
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

// Export Cart for use by the cart route.
export default Cart;
