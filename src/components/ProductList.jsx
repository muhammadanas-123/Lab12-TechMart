function ProductList({ products, onAddToCart }) {
  return (
    <section className="products-grid">
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <h2>{product.name}</h2>
          <p>Rs. {product.price.toLocaleString("en-PK")}</p>
          <button onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </article>
      ))}
    </section>
  );
}

export default ProductList;
