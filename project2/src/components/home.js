import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import products from '../data/products';
import Card from './card';
import ModalWindow from './modalwindow';

function Home({
  catalogProducts = products,
  heading = 'Explore Our Comics & Manga',
  onAddToCart
}) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [highlightedId, setHighlightedId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const highlightTimeout = useRef(null);

  useEffect(() => () => window.clearTimeout(highlightTimeout.current), []);

  function handleSearch(event) {
    event.preventDefault();
    const query = searchTerm.trim().toLocaleLowerCase();
    if (!query) return;

    const matchedProduct = catalogProducts.find(
      (product) => product.title.toLocaleLowerCase() === query
    );

    if (!matchedProduct) {
      navigate('/not-found');
      return;
    }

    window.clearTimeout(highlightTimeout.current);
    setHighlightedId(matchedProduct.id);

    const card = document.getElementById(`product-${matchedProduct.id}`);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });

    highlightTimeout.current = window.setTimeout(() => {
      setHighlightedId(null);
    }, 3000);
  }

  return (
    <div className="home-container">
      <header className="hero-banner">
        <div className="hero-content">
          <h1>Find your next panel-by-panel adventure</h1>
          <p>Discover stories told panel by panel, from comics to manga.</p>
          <form onSubmit={handleSearch} className="search-form" role="search">
            <label className="search-label" htmlFor="catalog-search">
              Search by title
            </label>
            <input
              id="catalog-search"
              type="search"
              placeholder="Search titles in this collection"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">Search</button>
          </form>
          <Link to="/comics" className="cta-button">Browse comics</Link>
        </div>
      </header>

      <section className="featured-section" aria-labelledby="catalog-title">
        <h2 id="catalog-title">{heading} ({catalogProducts.length})</h2>
        <div className="book-grid">
          {catalogProducts.map((product) => (
            <Card
              key={product.id}
              product={product}
              highlighted={highlightedId === product.id}
              onOpen={setSelectedProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      <section className="services-section" aria-labelledby="info-title">
        <h2 id="info-title">A Catalog for Curious Readers</h2>
        <div className="services-grid">
          <article className="service-card">
            <h3>Explore comics</h3>
            <p>Discover fictional adventures, mysteries, and heroes in comic form.</p>
          </article>
          <article className="service-card">
            <h3>Browse manga</h3>
            <p>Find sample fantasy, science-fiction, and everyday-life manga stories.</p>
          </article>
          <article className="service-card">
            <h3>Easy cart updates</h3>
            <p>Choose quantities, add titles, and update your cart at any time.</p>
          </article>
        </div>
      </section>
      {selectedProduct && (
        <ModalWindow
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}

export default Home;
