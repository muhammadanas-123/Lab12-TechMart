import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useCart();

  return (
    <main className="page">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <section className="panel empty-state">
          <h2>Your cart is empty</h2>
          <p>Add some products before checkout.</p>
          <Link className="primary-button link-button" to="/">
            Browse Products
          </Link>
        </section>
      ) : (
        <>
          <section className="panel">
            {cart.map((item) => (
              <div className="cart-row" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>Rs. {item.price.toLocaleString("en-PK")} each</p>
                </div>

                <div className="quantity-control">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    −
                  </button>
                  <strong>{item.quantity}</strong>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    +
                  </button>
                </div>

                <strong>
                  Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                </strong>

                <button
                  className="danger-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </section>

          <section className="panel cart-summary">
            <h2>Cart Summary</h2>
            <h3>Total: Rs. {cartTotal.toLocaleString("en-PK")}</h3>
            <Link className="primary-button link-button" to="/checkout">
              Proceed to Checkout
            </Link>
          </section>
        </>
      )}
    </main>
  );
}

export default Cart;
