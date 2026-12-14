import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Orders() {
  const { orders } = useCart();

  return (
    <main className="page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <section className="panel empty-state">
          <h2>No orders yet</h2>
          <p>Your confirmed orders will appear here.</p>
          <Link className="primary-button link-button" to="/">
            Browse Products
          </Link>
        </section>
      ) : (
        orders.map((order) => (
          <section className="panel order-card" key={order.id}>
            <h2>{order.id}</h2>
            <p><strong>Date:</strong> {order.date}</p>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Payment:</strong> {order.payment}</p>

            {order.items.map((item) => (
              <p key={item.id}>
                {item.name} × {item.quantity}
              </p>
            ))}

            <h3>
              Total: Rs. {order.total.toLocaleString("en-PK")}
            </h3>
          </section>
        ))
      )}
    </main>
  );
}

export default Orders;
