// Import React to support JSX syntax.
import React from 'react';

// New York sales tax rate, represented as a decimal percentage.
const NY_SALES_TAX_RATE = 0.0816;

// Define the cart page and receive cart data plus update callbacks.
function Cart({ cart, updateQuantity, removeFromCart }) {
  // Sum item prices in cents to avoid floating-point currency calculations.
  const subtotalCents = cart.reduce(
    (sum, item) => sum + item.priceCents * item.quantity,
    0
  );
  // Round the tax to the nearest cent.
  const taxCents = Math.round(subtotalCents * NY_SALES_TAX_RATE);
  // Add the rounded tax to the subtotal to get the final amount.
  const totalCents = subtotalCents + taxCents;

  // Render the cart page.
  return (
    <div className="cart-container">
      {/* Display the page heading. */}
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        {/* Show an empty message or the products currently in the cart. */}
        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          /* Render every cart item, including its current quantity. */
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
                  {/* Multiply the item's price in cents by its quantity. */}
                  <strong>${((item.priceCents * item.quantity) / 100).toFixed(2)}</strong>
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
        )}
        {/* Always show the cost breakdown, including when the cart is empty. */}
        <aside className="cart-summary">
          {/* Show the summary heading. */}
          <h2>Cart Summary</h2>
          {/* Display the sum of all item prices before tax. */}
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${(subtotalCents / 100).toFixed(2)}</span>
          </div>
          {/* Display New York sales tax calculated from the subtotal. */}
          <div className="summary-row">
            <span>New York sales tax (8.16%)</span>
            <span>${(taxCents / 100).toFixed(2)}</span>
          </div>
          {/* Display subtotal plus sales tax. */}
          <div className="summary-row summary-total">
            <strong>Total</strong>
            <strong>${(totalCents / 100).toFixed(2)}</strong>
          </div>
        </aside>
      </div>
    </div>
  );
}

// Export Cart for use by the cart route.
export default Cart;
