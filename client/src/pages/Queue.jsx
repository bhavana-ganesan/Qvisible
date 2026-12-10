
import React, { useContext } from "react";
import { OrderContext } from "../context/OrderContext";

function Queue() {
  const { orders, loadingOrders } = useContext(OrderContext);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Queue Status</h2>

      <p style={styles.subtitle}>
        Track your canteen orders and their current status.
      </p>

      {loadingOrders ? (
        <div style={styles.emptyBox}>
          <p>Loading your queue details...</p>
        </div>
      ) : orders.length === 0 ? (
        <div style={styles.emptyBox}>
          <h3>No Active Orders</h3>
          <p>Your placed orders will appear here.</p>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <div>
                <h3 style={styles.queueNumber}>
                  Queue Number: #{order.queueNumber}
                </h3>

                <p style={styles.orderId}>
                  Order ID: {order.id}
                </p>
              </div>

              <span style={styles.status}>
                {order.status}
              </span>
            </div>

            <div style={styles.waitBox}>
              <div>
                <p style={styles.smallLabel}>
                  Order Progress
                </p>

                <h2 style={styles.waitTime}>
                  {order.status}
                </h2>
              </div>

              <span style={{ fontSize: "30px" }}>⏳</span>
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
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },
  card: {
    background: "white",
    padding: "22px",
    marginBottom: "22px",
    borderRadius: "14px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.07)",
    border: "1px solid #edf0ed",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
  },
  queueNumber: {
    color: "#123d2b",
    margin: "0 0 8px",
  },
  orderId: {
    color: "#888",
    fontSize: "13px",
    margin: 0,
  },
  status: {
    background: "#e5f5eb",
    color: "#176b3a",
    padding: "7px 14px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "bold",
  },
  waitBox: {
    background: "#f0f7f2",
    padding: "15px 20px",
    borderRadius: "10px",
    margin: "22px 0",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  smallLabel: {
    color: "#666",
    fontSize: "13px",
    margin: "0 0 5px",
  },
  waitTime: {
    color: "#123d2b",
    margin: 0,
    fontSize: "23px",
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

export default Queue;
