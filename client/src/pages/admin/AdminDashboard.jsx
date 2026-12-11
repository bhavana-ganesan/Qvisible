
import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api";

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");

        const [ordersResponse, menuResponse] = await Promise.all([
          fetch(`${API_URL}/orders/all`, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }),
          fetch(`${API_URL}/menu`)
        ]);

        const ordersResult = await ordersResponse.json();
        const menuResult = await menuResponse.json();

        if (!ordersResponse.ok) {
          throw new Error(
            ordersResult.message || "Unable to fetch orders"
          );
        }

        if (!menuResponse.ok) {
          throw new Error(
            menuResult.message || "Unable to fetch menu items"
          );
        }

        setOrders(ordersResult.data || []);
        setMenuItems(menuResult.data || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const pendingOrders = orders.filter(
    order => order.status === "Pending"
  ).length;

  const completedOrders = orders.filter(
    order => order.status === "Completed"
  ).length;

  const cardStyle = {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    color: "#123d2b"
  };

  if (loading) {
    return <div style={{ padding: "30px" }}>Loading dashboard...</div>;
  }

  return (
    <div style={{
      padding: "30px",
      backgroundColor: "#f5f7f6",
      minHeight: "100vh"
    }}>
      <h1 style={{ color: "#123d2b" }}>Admin Dashboard</h1>
      <p>Welcome to CanteenQ Admin Panel</p>

      {error && (
        <p style={{ color: "red" }}>{error}</p>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px",
        marginTop: "30px"
      }}>
        <div style={cardStyle}>
          <h3>Total Orders</h3>
          <h2>{orders.length}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Pending Orders</h3>
          <h2>{pendingOrders}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Completed Orders</h3>
          <h2>{completedOrders}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Menu Items</h3>
          <h2>{menuItems.length}</h2>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
