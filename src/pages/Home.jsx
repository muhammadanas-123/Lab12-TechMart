import { useCart, sampleProducts } from "../context/CartContext";
import ProductList from "../components/ProductList";

function Home() {
  const { addToCart } = useCart();

  return (
    <main className="container">
      <h1>Welcome to TechMart</h1>
      <p>Explore our latest products and add your favourites to cart.</p>

      <ProductList
        products={sampleProducts}
        onAddToCart={addToCart}
      />
    </main>
  );
}

export default Home;
