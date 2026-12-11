import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency, TAX_RATE } from '../utils/currency';

function Cart({ items, onQuantityChange, onRemove }) {
  const subtotalCents = items.reduce(
    (total, item) => total + item.product.priceCents * item.quantity,
    0
  );
  const taxCents = Math.round(subtotalCents * TAX_RATE);
  const totalCents = subtotalCents + taxCents;

  return (
    <section className="cart-container" aria-labelledby="cart-title">
      <h1 id="cart-title">Shopping Cart</h1>
      {items.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link className="cta-button" to="/comics">Browse Comics</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(({ product, quantity }) => (
              <article className="cart-item" key={product.id}>
                <img src={product.image} alt={product.imageName} className="cart-image" />
                <div className="cart-item-info">
                  <h2>{product.title}</h2>
                  <p>{formatCurrency(product.priceCents)} each</p>
                  <label htmlFor={`cart-quantity-${product.id}`}>Quantity</label>
                  <input
                    id={`cart-quantity-${product.id}`}
                    type="number"
                    min="1"
                    max="99"
                    value={quantity}
                    onChange={(event) => onQuantityChange(product.id, Number(event.target.value))}
                  />
                </div>
                <div className="cart-item-total">
                  <strong>{formatCurrency(product.priceCents * quantity)}</strong>
                  <button
                    type="button"
                    className="remove-btn"
                    aria-label={`Remove ${product.title} from cart`}
                    onClick={() => onRemove(product.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
          <aside className="cart-summary" aria-labelledby="summary-title">
            <h2 id="summary-title">Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatCurrency(subtotalCents)}</strong>
            </div>
            <div className="summary-row">
              <span>NY sales tax (8.16%)</span>
              <strong>{formatCurrency(taxCents)}</strong>
            </div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <strong>{formatCurrency(totalCents)}</strong>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default Cart;
