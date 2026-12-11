import React from 'react';
import '../App.css';
function About() {
  return (
    <section className="about-container" aria-labelledby="about-title">
      <header className="about-header">
        <h1 id="about-title">About Panels &amp; Pages</h1>
        <p>A sample catalog celebrating stories told panel by panel.</p>
      </header>

      <div className="about-content">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Panels &amp; Pages is a sample sales website for readers curious
            about comics and manga. It brings imaginative titles together in
            an easy-to-explore collection.
          </p>
          <p>
            The titles and creators are fictional sample products. The cart
            calculates an example total, but this demo does not submit orders
            or process payments.
          </p>

          <h2>What We Value</h2>
          <p>
            We love visual storytelling in all its forms—from bold superhero
            adventures to quiet slice-of-life manga—and hope browsing inspires
            readers to find a new kind of story to enjoy.
          </p>
        </div>

        <aside className="store-info-box" aria-labelledby="catalog-info-title">
          <h3 id="catalog-info-title">Catalog Information</h3>
          <ul>
            <li><strong>Collection:</strong> Fictional comics and manga</li>
            <li><strong>Browsing:</strong> Search titles and open product details</li>
            <li><strong>Cart:</strong> Add products and review an estimated total</li>
            <li><strong>Checkout:</strong> Not available on this demo</li>
            <li><strong>Contact details:</strong> Not applicable</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default About;
