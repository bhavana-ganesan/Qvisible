
import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedStatuses, setSelectedStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/orders/all`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to fetch orders");
      }

      setOrders(result.data || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = (orderId, status) => {
    setSelectedStatuses(prev => ({
      ...prev,
      [orderId]: status
    }));

    setSuccess("");
    setError("");
  };

  const updateOrderStatus = async (orderId, currentStatus) => {
    const newStatus = selectedStatuses[orderId] || currentStatus;

    if (newStatus === currentStatus) {
      setError("Please select a different status.");
      return;
    }

    try {
      setUpdatingOrderId(orderId);
      setError("");
      setSuccess("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            status: newStatus
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to update order status"
        );
      }

      setOrders(prev =>
        prev.map(order =>
          order._id === orderId
            ? { ...order, status: result.data.status }
            : order
        )
      );

      setSelectedStatuses(prev => ({
        ...prev,
        [orderId]: result.data.status
      }));

      setSuccess("Order status updated successfully!");
    } catch (error) {
      setError(error.message);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "#f0ad4e";
      case "Preparing":
        return "#3498db";
      case "Ready":
        return "#8e44ad";
      case "Completed":
        return "#27ae60";
      case "Cancelled":
        return "#e74c3c";
      default:
        return "#555";
    }
  };

  const cellStyle = {
    padding: "14px",
    borderBottom: "1px solid #ddd",
    verticalAlign: "top"
  };

  if (loading) {
    return (
      <div style={{ padding: "30px" }}>
        Loading orders...
      </div>
    );
  }

  return (
    <div style={{
      padding: "30px",
      backgroundColor: "#f5f7f6",
      minHeight: "100vh"
    }}>
      <h1 style={{ color: "#123d2b" }}>
        Orders Management
      </h1>

      <p>View and manage all student orders.</p>

      <button
        onClick={fetchOrders}
        style={{
          padding: "10px 18px",
          backgroundColor: "#123d2b",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginTop: "10px"
        }}
      >
        Refresh Orders
      </button>

      {error && (
        <p style={{ color: "red", marginTop: "15px" }}>
          {error}
        </p>
      )}

      {success && (
        <p style={{ color: "green", marginTop: "15px" }}>
          {success}
        </p>
      )}

      <div style={{
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "12px",
        marginTop: "25px",
        overflowX: "auto"
      }}>
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left"
          }}>
            <thead>
              <tr style={{ backgroundColor: "#e8efeb" }}>
                <th style={cellStyle}>Token</th>
                <th style={cellStyle}>Student</th>
                <th style={cellStyle}>Food Items</th>
                <th style={cellStyle}>Total Amount</th>
                <th style={cellStyle}>Current Status</th>
                <th style={cellStyle}>Update Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map(order => (
                <tr key={order._id}>
                  <td style={cellStyle}>
                    #{order.tokenNumber}
                  </td>

                  <td style={cellStyle}>
                    <strong>
                      {order.user?.name || "Unknown"}
                    </strong>
                    <br />
                    <small>
                      {order.user?.email || "No email"}
                    </small>
                  </td>

                  <td style={cellStyle}>
                    {order.items?.map((item, index) => (
                      <div key={index}>
                        {item.name}
                        {item.variantName
                          ? ` (${item.variantName})`
                          : ""}
                        {" "}× {item.quantity}
                      </div>
                    ))}
                  </td>

                  <td style={cellStyle}>
                    ₹{order.totalAmount}
                  </td>

                  <td style={cellStyle}>
                    <span style={{
                      backgroundColor: getStatusColor(order.status),
                      color: "white",
                      padding: "6px 12px",
                      borderRadius: "20px",
                      fontSize: "12px"
                    }}>
                      {order.status}
                    </span>
                  </td>

                  <td style={cellStyle}>
                    <select
                      value={
                        selectedStatuses[order._id] || order.status
                      }
                      onChange={(e) =>
                        handleStatusChange(
                          order._id,
                          e.target.value
                        )
                      }
                      style={{
                        padding: "8px",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                        marginBottom: "8px"
                      }}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Ready">Ready</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                    <br />

                    <button
                      onClick={() =>
                        updateOrderStatus(order._id, order.status)
                      }
                      disabled={updatingOrderId === order._id}
                      style={{
                        padding: "8px 12px",
                        backgroundColor: "#123d2b",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer"
                      }}
                    >
                      {updatingOrderId === order._id
                        ? "Updating..."
                        : "Update"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
