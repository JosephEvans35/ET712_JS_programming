import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Define the catalog page and accept products, a heading, and a cart callback.
function Home({ products, heading = 'Comics', onAddToCart }) {
  // Store the current search text.
  const [searchTerm, setSearchTerm] = useState('');
  // Store the product whose details are currently open in the modal.
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Exclude manga products, then filter the remaining titles by search text.
  const visibleProducts = products.filter((product) =>
    product.category.toLowerCase() !== 'manga' &&
    product.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  // Render the hero, catalog grid, and optional product modal.
  return (
    <div className="home-container">
      {/* Display the hero banner and catalog search controls. */}
      <header className="hero-banner">
        <div className="hero-content">
          {/* Show the main promotional heading. */}
          <h1>Find your next panel-by-panel adventure</h1>
          {/* Describe the type of stories in the catalog. */}
          <p>Discover simple stories from comics and manga.</p>
          {/* Group the search label, input, and comics link. */}
          <div className="search-form" role="search">
            {/* Label the search input for screen readers and click targeting. */}
            <label className="search-label" htmlFor="catalog-search">Search by title</label>
            {/* Render the controlled search field. */}
            <input
              id="catalog-search"
              type="search"
              placeholder="Search titles"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="search-input"
            />
            {/* Link to the filtered comics route. */}
            <Link to="/comics" className="cta-button">Browse comics</Link>
          </div>
        </div>
      </header>

      {/* Display the filtered catalog section. */}
      <section className="featured-section" aria-labelledby="catalog-title">
        {/* Show the catalog heading and number of visible matches. */}
        <h2 id="catalog-title">{heading} ({visibleProducts.length})</h2>
        {/* Display an empty message when no product titles match. */}
        {visibleProducts.length === 0 ? (
          <p className="empty-cart">No titles match that search.</p>
        ) : (
          <div className="book-grid">
            {visibleProducts.map((product) => (
              <article className="book-card" key={product.id}>
                {/* Show the product category badge. */}
                <span className="card-badge">{product.category}</span>
                {/* Make the preview open the product details modal. */}
                <button
                  type="button"
                  className="product-preview"
                  onClick={() => setSelectedProduct(product)}
                  aria-label={`Learn about ${product.title}`}
                >
                  {/* Show the product cover image. */}
                  <img src={product.image} alt="" className="book-image" />
                  {/* Show the product title under the image. */}
                  <span className="product-preview-title">{product.title}</span>
                </button>
                {/* Group the creator, price, and add-to-cart control. */}
                <div className="book-info">
                  {/* Show the product creator. */}
                  <p className="author">by {product.creator}</p>
                  {/* Convert cents to dollars and format the price. */}
                  <p className="price">${(product.priceCents / 100).toFixed(2)}</p>
                  {/* Call the parent add-to-cart function with this product. */}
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

      {/* Render the details modal only after a product is selected. */}
      {selectedProduct && (
        <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
          {/* Create an accessible dialog and prevent backdrop clicks inside it. */}
          <section
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-details-title"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Render the close button for the modal. */}
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close details"
            >
              &times;
            </button>
            {/* Show the selected product's cover image. */}
            <img src={selectedProduct.image} alt="" className="modal-image" />
            {/* Group the selected product's details and price. */}
            <div className="modal-info">
              {/* Show the selected product category. */}
              <span className="card-badge">{selectedProduct.category}</span>
              {/* Show the selected product title. */}
              <h2 id="product-details-title">{selectedProduct.title}</h2>
              {/* Show the selected product creator. */}
              <p className="author">by {selectedProduct.creator}</p>
              {/* Show the selected product description. */}
              <p>{selectedProduct.description}</p>
              {/* Convert cents to dollars and show the modal price. */}
              <p className="price">${(selectedProduct.priceCents / 100).toFixed(2)}</p>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

// Export Home for use as a routed page component.
export default Home;
