
import { useCart, sampleProducts } from "../context/CartContext";
import ProductList from "../components/ProductList";

function Home() {
  const { addToCart } = useCart();

  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">WELCOME TO TECHMART</span>

          <h1>
            Upgrade Your Life.
            <br />
            <span>Shop Smarter.</span>
          </h1>

          <p>
            Discover amazing gadgets, fashion and everyday essentials
            at prices you'll love.
          </p>

          <a href="#products" className="hero-button">
            Explore Products →
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000&auto=format&fit=crop"
            alt="Modern technology and gadgets"
          />
        </div>
      </section>

      <section className="benefits-section">
        <div className="benefit">
          <span>🚚</span>
          <div>
            <h3>Easy Shopping</h3>
            <p>Simple shopping experience</p>
          </div>
        </div>

        <div className="benefit">
          <span>💳</span>
          <div>
            <h3>Mock Payment</h3>
            <p>Secure checkout demonstration</p>
          </div>
        </div>

        <div className="benefit">
          <span>⭐</span>
          <div>
            <h3>Quality Products</h3>
            <p>Explore our product collection</p>
          </div>
        </div>
      </section>

      <section className="shop-section" id="products">
        <div className="section-heading">
          <div>
            <span className="section-label">OUR COLLECTION</span>
            <h2>Explore Our Products</h2>
            <p>Find something you'll love.</p>
          </div>
          <span className="product-count">
            {sampleProducts.length} Products
          </span>
        </div>

        <ProductList
          products={sampleProducts}
          onAddToCart={addToCart}
        />
      </section>

      <section className="promo-section">
        <div>
          <span>THE TECHMART EXPERIENCE</span>
          <h2>Everything you need, in one place.</h2>
          <p>
            Browse our collection and enjoy a simple online shopping
            experience.
          </p>
          <a href="#products">Shop Collection →</a>
        </div>

        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop"
          alt="Technology workspace"
        />
      </section>

      <footer className="site-footer">
        <h2>TechMart</h2>
        <p>Your everyday shopping destination.</p>
        <small>© 2026 TechMart. All rights reserved.</small>
      </footer>
    </main>
  );
}

export default Home;
