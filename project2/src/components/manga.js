// Reuse the home catalog layout for the manga-only page.
import Home from './home';

// Render only manga products using the same presentation and cart action as Home.
function Manga({ products, onAddToCart }) {
  return (
    <Home
      products={products.filter((product) => product.type === 'manga')}
      heading="Manga"
      onAddToCart={onAddToCart}
    />
  );
}

export default Manga;

