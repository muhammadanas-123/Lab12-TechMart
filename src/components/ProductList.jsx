
const productImages = {
  Laptop:
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&auto=format&fit=crop",
  Smartphone:
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&auto=format&fit=crop",
  "T-Shirt":
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&auto=format&fit=crop",
  Jeans:
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700&auto=format&fit=crop",
  Headphones:
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop",
  "Smart Watch":
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&auto=format&fit=crop"
};

function ProductList({ products, onAddToCart }) {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <div className="product-image">
            <img
              src={productImages[product.name] || "https://placehold.co/600x400?text=TechMart"}
              alt={product.name}
              loading="lazy"
            />
            <span className="product-tag">Featured</span>
          </div>

          <div className="product-info">
            <span className="product-category">TECHMART COLLECTION</span>
            <h2>{product.name}</h2>

            <div className="product-price">
              Rs. {product.price.toLocaleString("en-PK")}
            </div>

            <button
              className="add-cart-btn"
              onClick={() => onAddToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ProductList;
