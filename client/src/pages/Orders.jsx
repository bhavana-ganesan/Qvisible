
import React, { useContext } from "react";
import { OrderContext } from "../context/OrderContext";

function Orders() {
  const { orders, loadingOrders } = useContext(OrderContext);

  return (
    <div style={{ padding: "25px" }}>
      <h2>My Orders</h2>

      {loadingOrders ? (
        <p>Loading your orders...</p>
      ) : orders.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            style={{
              background: "white",
              padding: "18px",
              marginBottom: "15px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            }}
          >
            <h3>Order #{order.id}</h3>

            <p>Date: {order.date}</p>

            <h3>Queue Number: {order.queueNumber}</h3>

            <p>
              Status: <strong>{order.status}</strong>
            </p>

            <h4>Food Items:</h4>

            {order.items.map((item, index) => (
              <p key={index}>
                {item.name}
                {item.variantName && ` - ${item.variantName}`}
                {" | "}Quantity: {item.quantity}
                {" | "}₹{item.price * item.quantity}
              </p>
            ))}

            <h3>Total Amount: ₹{order.total}</h3>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
