import React, { useState } from 'react';
import { formatCurrency } from '../utils/currency';

function Card({ product, highlighted, onOpen, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  function handleKeyDown(event) {
    if (
      event.target === event.currentTarget &&
      (event.key === 'Enter' || event.key === ' ')
    ) {
      event.preventDefault();
      onOpen(product);
    }
  }

  return (
    <article
      id={`product-${product.id}`}
      className={`book-card${highlighted ? ' highlighted-card' : ''}`}
      aria-label={`${product.title}, ${product.category}`}
      tabIndex={0}
      onClick={() => onOpen(product)}
      onKeyDown={handleKeyDown}
    >
      <span className="card-badge">{product.category}</span>
      <img src={product.image} alt={product.imageName} className="book-image" />
      <div className="book-info">
        <h3>{product.title}</h3>
        <p className="author">by {product.creator}</p>
        <p className="price">{formatCurrency(product.priceCents)}</p>
        <label
          className="quantity-label"
          htmlFor={`quantity-${product.id}`}
          onClick={(event) => event.stopPropagation()}
        >
          Quantity
        </label>
        <select
          id={`quantity-${product.id}`}
          aria-label={`Quantity for ${product.title}`}
          className="quantity-select"
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
          onClick={(event) => event.stopPropagation()}
        >
          {Array.from({ length: 10 }, (_, index) => index + 1).map((count) => (
            <option key={count} value={count}>{count}</option>
          ))}
        </select>
        <button
          type="button"
          className="buy-btn"
          aria-label={`Add ${product.title} to cart`}
          onClick={(event) => {
            event.stopPropagation();
            onAddToCart(product, quantity);
          }}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default Card;
