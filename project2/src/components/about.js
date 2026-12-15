import React from 'react';
import '../App.css';

// Define the About page component.
function About() {
  // Render information about the fictional demo store.
  return (
    <section className="about-container" aria-labelledby="about-title">
      {/* Introduce the page with a heading and subtitle. */}
      <header className="about-header">
        <h1 id="about-title">About Panels &amp; Pages</h1>
        <p>A sample catalog celebrating stories told panel by panel.</p>
      </header>

      {/* Group the store story and catalog information. */}
      <div className="about-content">
        {/* Display descriptive text about the demo. */}
        <div className="about-text">
          {/* Introduce the store's story section. */}
          <h2>Our Story</h2>
          <p>
            {/* Explain the purpose of the fictional sales website. */}
            Panels &amp; Pages is a sample sales website for readers curious
            about comics and manga. It brings imaginative titles together in
            an easy-to-explore collection.
          </p>
          <p>
            {/* Clarify that products are fictional and checkout is unavailable. */}
            The titles and creators are fictional sample products. The cart
            calculates an example total, but this demo does not submit orders
            or process payments.
          </p>
          

          {/* Introduce the values section. */}
          <h2>What We Value</h2>
          <p>
            {/* Describe the site's appreciation for visual storytelling. */}
            We love visual storytelling in all its forms—from bold superhero
            adventures to quiet slice-of-life manga—and hope browsing inspires
            readers to find a new kind of story to enjoy.
          </p>
        </div>

        {/* Display a side panel listing catalog features. */}
        <aside className="store-info-box" aria-labelledby="catalog-info-title">
          {/* Label the catalog information panel. */}
          <h3 id="catalog-info-title">Catalog Information</h3>
          {/* List the relevant capabilities and limitations. */}
          <ul>
            {/* Identify the fictional collection type. */}
            <li><strong>Collection:</strong> Fictional comics and manga</li>
            {/* Summarize catalog browsing features. */}
            <li><strong>Browsing:</strong> Search titles and open product details</li>
            {/* Summarize cart features. */}
            <li><strong>Cart:</strong> Add products and review an estimated total</li>
            {/* State that checkout is not implemented. */}
            <li><strong>Checkout:</strong> Not available on this demo</li>
            {/* State that contact details are not provided. */}
            <li><strong>Contact details:</strong> Not applicable</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

// Export About for use as a routed page component.
export default About;
