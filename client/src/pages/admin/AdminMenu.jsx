
import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api";

const AdminMenu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: ""
  });

  // Get menu items
  const fetchMenu = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/menu`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch menu");
      }

      const items = Array.isArray(result.data)
        ? result.data
        : Array.isArray(result)
        ? result
        : [];

      setMenuItems(items);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add new menu item
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please log in as admin.");
        return;
      }

      const response = await fetch(`${API_URL}/menu`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          available: true
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to add menu item");
      }

      setMessage("Menu item added successfully!");

      setFormData({
        name: "",
        category: "",
        price: "",
        description: "",
        image: ""
      });

      fetchMenu();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Menu Management</h1>
      <p style={styles.subtitle}>
        Add and manage food items in your canteen.
      </p>

      {/* Add Menu Form */}
      <div style={styles.card}>
        <h2 style={styles.cardHeading}>Add New Food Item</h2>

        <form onSubmit={handleSubmit}>
          <div style={styles.formGrid}>
            <input
              style={styles.input}
              type="text"
              name="name"
              placeholder="Food Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              style={styles.input}
              type="text"
              name="category"
              placeholder="Category (Snacks, Meals, Drinks)"
              value={formData.category}
              onChange={handleChange}
              required
            />

            <input
              style={styles.input}
              type="number"
              name="price"
              placeholder="Price"
              min="1"
              value={formData.price}
              onChange={handleChange}
              required
            />

            <input
              style={styles.input}
              type="text"
              name="image"
              placeholder="Image URL (optional)"
              value={formData.image}
              onChange={handleChange}
            />
          </div>

          <textarea
            style={styles.textarea}
            name="description"
            placeholder="Food Description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
          />

          <button style={styles.button} type="submit">
            Add Food Item
          </button>
        </form>

        {message && <p style={styles.message}>{message}</p>}
      </div>

      {/* Existing Menu Items */}
      <div style={styles.card}>
        <div style={styles.listHeader}>
          <h2 style={styles.cardHeading}>Existing Menu Items</h2>

          <button style={styles.refreshButton} onClick={fetchMenu}>
            Refresh
          </button>
        </div>

        {loading ? (
          <p>Loading menu items...</p>
        ) : menuItems.length === 0 ? (
          <p>No menu items found.</p>
        ) : (
          <div style={styles.menuGrid}>
            {menuItems.map((item) => (
              <div key={item._id} style={styles.menuItem}>
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    style={styles.foodImage}
                  />
                )}

                <h3>{item.name}</h3>
                <p>{item.category}</p>
                <p>{item.description}</p>
                <strong>₹{item.price}</strong>

                <p
                  style={{
                    color: item.available ? "green" : "red",
                    fontWeight: "bold"
                  }}
                >
                  {item.available ? "Available" : "Unavailable"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    background: "#f5f7f6",
    minHeight: "100vh"
  },
  heading: {
    color: "#123d2b",
    marginBottom: "5px"
  },
  subtitle: {
    color: "#666",
    marginBottom: "25px"
  },
  card: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    marginBottom: "25px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
  },
  cardHeading: {
    color: "#123d2b",
    marginTop: 0
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "15px"
  },
  input: {
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "7px",
    fontSize: "14px",
    width: "100%",
    boxSizing: "border-box"
  },
  textarea: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    marginTop: "15px",
    border: "1px solid #ddd",
    borderRadius: "7px",
    fontSize: "14px"
  },
  button: {
    background: "#123d2b",
    color: "white",
    padding: "12px 22px",
    border: "none",
    borderRadius: "7px",
    marginTop: "15px",
    cursor: "pointer"
  },
  message: {
    marginTop: "15px",
    color: "#123d2b",
    fontWeight: "bold"
  },
  listHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap"
  },
  refreshButton: {
    padding: "9px 16px",
    background: "#e8eee9",
    color: "#123d2b",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  },
  menuGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px"
  },
  menuItem: {
    border: "1px solid #e5e5e5",
    borderRadius: "10px",
    padding: "15px"
  },
  foodImage: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px"
  }
};

export default AdminMenu;
