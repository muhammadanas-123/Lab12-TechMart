import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cart, cartTotal, placeOrder } = useCart();
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    const order = placeOrder();

    if (order) {
      setConfirmedOrder(order);
    }
  };

  if (confirmedOrder) {
    return (
      <main className="page">
        <section className="panel success-panel">
          <h1>Order Placed Successfully!</h1>
          <p>Your mock payment was successful.</p>
          <p><strong>Order ID:</strong> {confirmedOrder.id}</p>
          <p>
            <strong>Total Paid:</strong> Rs.{" "}
            {confirmedOrder.total.toLocaleString("en-PK")}
          </p>
          <p><strong>Payment:</strong> {confirmedOrder.payment}</p>

          <Link className="primary-button link-button" to="/orders">
            View My Orders
          </Link>
        </section>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="page">
        <section className="panel empty-state">
          <h2>No items available for checkout</h2>
          <Link className="primary-button link-button" to="/">
            Browse Products
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <h1>Checkout</h1>

      <section className="panel">
        <h2>Order Summary</h2>

        {cart.map((item) => (
          <div className="checkout-row" key={item.id}>
            <span>{item.name} × {item.quantity}</span>
            <strong>
              Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
            </strong>
          </div>
        ))}

        <div className="checkout-total">
          <h2>Total: Rs. {cartTotal.toLocaleString("en-PK")}</h2>
        </div>

        <p className="hint">
          This is a demonstration only. No real payment will be processed.
        </p>

        <button className="primary-button" onClick={handlePlaceOrder}>
          Place Order (Mock Payment)
        </button>

        <button className="secondary-button" onClick={() => navigate("/cart")}>
          Back to Cart
        </button>
      </section>
    </main>
  );
}

export default Checkout;
