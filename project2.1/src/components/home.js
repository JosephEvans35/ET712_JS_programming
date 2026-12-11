import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Home({ products, heading = 'Comics & Manga', onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const visibleProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div className="home-container">
      <header className="hero-banner">
        <div className="hero-content">
          <h1>Find your next panel-by-panel adventure</h1>
          <p>Discover simple stories from comics and manga.</p>
          <div className="search-form" role="search">
            <label className="search-label" htmlFor="catalog-search">Search by title</label>
            <input
              id="catalog-search"
              type="search"
              placeholder="Search titles"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="search-input"
            />
            <Link to="/comics" className="cta-button">Browse comics</Link>
          </div>
        </div>
      </header>

      <section className="featured-section" aria-labelledby="catalog-title">
        <h2 id="catalog-title">{heading} ({visibleProducts.length})</h2>
        {visibleProducts.length === 0 ? (
          <p className="empty-cart">No titles match that search.</p>
        ) : (
          <div className="book-grid">
            {visibleProducts.map((product) => (
              <article className="book-card" key={product.id}>
                <span className="card-badge">{product.category}</span>
                <button
                  type="button"
                  className="product-preview"
                  onClick={() => setSelectedProduct(product)}
                  aria-label={`Learn about ${product.title}`}
                >
                  <img src={product.image} alt="" className="book-image" />
                  <span className="product-preview-title">{product.title}</span>
                </button>
                <div className="book-info">
                  <p className="author">by {product.creator}</p>
                  <p className="price">${(product.priceCents / 100).toFixed(2)}</p>
                  <button
                    type="button"
                    className="buy-btn"
                    onClick={() => onAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      {selectedProduct && (
        <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <section
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-details-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close details"
            >
              &times;
            </button>
            <img src={selectedProduct.image} alt="" className="modal-image" />
            <div className="modal-info">
              <span className="card-badge">{selectedProduct.category}</span>
              <h2 id="product-details-title">{selectedProduct.title}</h2>
              <p className="author">by {selectedProduct.creator}</p>
              <p>{selectedProduct.description}</p>
              <p className="price">${(selectedProduct.priceCents / 100).toFixed(2)}</p>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default Home;
