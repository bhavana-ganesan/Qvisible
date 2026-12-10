
import React, { useContext } from "react";
import { OrderContext } from "../context/OrderContext";

function History() {
  const { orders, loadingOrders } = useContext(OrderContext);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Order History</h2>

      <p style={styles.subtitle}>
        View all your previously placed canteen orders.
      </p>

      {loadingOrders ? (
        <div style={styles.emptyBox}>
          <p>Loading your order history...</p>
        </div>
      ) : orders.length === 0 ? (
        <div style={styles.emptyBox}>
          <h3>No Previous Orders</h3>
          <p>
            Your order history will appear here after placing an order.
          </p>
        </div>
      ) : (
        [...orders].map((order) => (
          <div key={order.id} style={styles.card}>
            <div style={styles.header}>
              <div>
                <h3 style={styles.orderTitle}>
                  Order #{order.id}
                </h3>

                <p style={styles.date}>
                  📅 {order.date}
                </p>
              </div>

              <span style={styles.status}>
                {order.status}
              </span>
            </div>

            <div style={styles.info}>
              <p>
                <strong>Queue Number:</strong> #{order.queueNumber}
              </p>

              <p>
                <strong>Order Status:</strong> {order.status}
              </p>
            </div>

            <h4 style={styles.itemsHeading}>
              Ordered Items
            </h4>

            {order.items.map((item, index) => (
              <div key={index} style={styles.itemRow}>
                <div>
                  <strong>{item.name}</strong>

                  {item.variantName && (
                    <p style={styles.variant}>
                      Variety: {item.variantName}
                    </p>
                  )}

                  <p style={styles.quantity}>
                    Quantity: {item.quantity}
                  </p>
                </div>

                <strong>
                  ₹{item.price * item.quantity}
                </strong>
              </div>
            ))}

            <div style={styles.totalRow}>
              <strong>Total Amount</strong>
              <strong>₹{order.total}</strong>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "25px",
    minHeight: "100vh",
    background: "#f8faf8",
  },
  heading: {
    color: "#123d2b",
    fontSize: "28px",
    marginBottom: "8px",
  },
  subtitle: {
    color: "#666",
    marginBottom: "25px",
  },
  emptyBox: {
    background: "white",
    padding: "35px",
    borderRadius: "12px",
    textAlign: "center",
    marginTop: "25px",
    color: "#666",
  },
  card: {
    background: "white",
    padding: "22px",
    marginBottom: "20px",
    borderRadius: "14px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.07)",
    border: "1px solid #edf0ed",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
  },
  orderTitle: {
    color: "#123d2b",
    margin: "0 0 8px",
  },
  date: {
    color: "#888",
    fontSize: "13px",
  },
  status: {
    background: "#e5f5eb",
    color: "#176b3a",
    padding: "7px 14px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "bold",
  },
  info: {
    background: "#f5f8f5",
    padding: "10px 15px",
    borderRadius: "9px",
    margin: "18px 0",
    color: "#555",
    fontSize: "14px",
  },
  itemsHeading: {
    color: "#123d2b",
    marginBottom: "12px",
  },
  itemRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    padding: "12px 0",
    borderBottom: "1px solid #eee",
  },
  variant: {
    color: "#777",
    fontSize: "13px",
    margin: "5px 0",
  },
  quantity: {
    color: "#777",
    fontSize: "13px",
    margin: "5px 0 0",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    color: "#123d2b",
    fontSize: "17px",
    marginTop: "18px",
  },
};

export default History;
