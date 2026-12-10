
import React, { useEffect, useState, useContext } from "react";
import "./Dashboard.css";
import { CartContext } from "../context/CartContext";

const categoryImages = {
  Pizza:
    "https://images.unsplash.com/photo-1671106681075-5a7233268cbd?auto=format&fit=crop&w=800&q=80",
  Burger:
    "https://images.unsplash.com/photo-1625683257212-116d74981941?auto=format&fit=crop&w=800&q=80",
  Waffles:
    "https://d25ztq5itsg0zk.cloudfront.net/c07c830aba74480cafe80d9ab271fe32",
  Sandwich:
    "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=800&q=80",
  Pasta:
    "https://images.unsplash.com/photo-1598866594230-a7c12756260f?auto=format&fit=crop&w=800&q=80",
  Fries:
    "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=80",
  Milkshake:
    "https://images.unsplash.com/photo-1696487773677-c0c8061fe3d2?auto=format&fit=crop&w=800&q=80"
};

function Dashboard() {
  const { cart, addToCart } = useContext(CartContext);

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedFood, setSelectedFood] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/menu")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch menu items");
        }
        return response.json();
      })
      .then((data) => {
        const menuItems = data.data || [];

        const updatedFoods = menuItems.filter(
          (food) =>
            !["paneer pizza", "paneer sandwich"].includes(
              food.name.trim().toLowerCase()
            )
        );

        setFoods(updatedFoods);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setError("Unable to load menu items. Please try again.");
        setLoading(false);
      });
  }, []);

  const openOptions = (food) => {
    setSelectedFood(food);

    const firstAvailable = food.variants?.find(
      (variant) => variant.available !== false
    );

    setSelectedVariant(firstAvailable || null);
  };

  const handleAddToCart = () => {
    if (!selectedFood || !selectedVariant) return;

    addToCart({
      id: `${selectedFood._id}-${selectedVariant.name}`,
      menuItem: selectedFood._id,
      name: selectedFood.name,
      variantName: selectedVariant.name,
      category: selectedFood.category,
      price: selectedVariant.price,
      quantity: 1
    });

    setSelectedFood(null);
    setSelectedVariant(null);
  };

  const handleDirectAdd = (food) => {
    addToCart({
      id: food._id,
      menuItem: food._id,
      name: food.name,
      variantName: "",
      category: food.category,
      price: food.price,
      quantity: 1
    });
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="dashboard-content">
      <h2>Today's Menu</h2>
      <h3>Cart Items: {cartCount}</h3>

      {loading ? (
        <p>Loading food items...</p>
      ) : error ? (
        <p>{error}</p>
      ) : foods.length === 0 ? (
        <p>No food items available.</p>
      ) : (
        <div className="food-container">
          {foods.map((food) => (
            <div className="food-card" key={food._id}>
              <h3>{food.name}</h3>

              <img
                src={categoryImages[food.name]}
                alt={food.name}
                onError={(e) => {
                  e.target.style.display = "none";
                }}
                style={{
                  width: "100%",
                  height: "170px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  marginBottom: "12px"
                }}
              />

              <p>{food.category}</p>
              <p>{food.description}</p>

              <p>
                {food.hasVariants && food.variants?.length > 0
                  ? `From ₹${Math.min(
                      ...food.variants.map((v) => v.price)
                    )}`
                  : `₹${food.price}`}
              </p>

              {!food.available ? (
                <button disabled>Unavailable</button>
              ) : food.hasVariants && food.variants?.length > 0 ? (
                <button onClick={() => openOptions(food)}>
                  Choose Options
                </button>
              ) : (
                <button onClick={() => handleDirectAdd(food)}>
                  Add to Cart
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {selectedFood && (
        <div
          onClick={() => {
            setSelectedFood(null);
            setSelectedVariant(null);
          }}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.65)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
            padding: "15px"
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#ffffff",
              borderRadius: "18px",
              width: "100%",
              maxWidth: "430px",
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 15px 40px rgba(0,0,0,0.25)"
            }}
          >
            <img
              src={categoryImages[selectedFood.name]}
              alt={selectedFood.name}
              onError={(e) => {
                e.target.style.display = "none";
              }}
              style={{
                width: "100%",
                height: "190px",
                objectFit: "cover",
                display: "block"
              }}
            />

            <div style={{ padding: "22px" }}>
              <h2
                style={{
                  color: "#123d2b",
                  margin: "0 0 6px"
                }}
              >
                {selectedFood.name}
              </h2>

              <p style={{ color: "#777", marginBottom: "18px" }}>
                Select your favourite variety
              </p>

              {selectedFood.variants.map((variant) => {
                const isSelected =
                  selectedVariant?.name === variant.name;

                return (
                  <label
                    key={variant.name}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "13px",
                      marginBottom: "10px",
                      border: isSelected
                        ? "2px solid #123d2b"
                        : "1px solid #e0e0e0",
                      background: isSelected ? "#edf5ef" : "white",
                      borderRadius: "10px",
                      cursor:
                        variant.available === false
                          ? "not-allowed"
                          : "pointer",
                      opacity:
                        variant.available === false ? 0.5 : 1
                    }}
                  >
                    <span style={{ color: "#333", fontWeight: 500 }}>
                      <input
                        type="radio"
                        name="foodVariant"
                        checked={isSelected}
                        disabled={variant.available === false}
                        onChange={() => setSelectedVariant(variant)}
                        style={{ accentColor: "#123d2b" }}
                      />
                      {" "}{variant.name}
                    </span>

                    <strong style={{ color: "#123d2b" }}>
                      ₹{variant.price}
                    </strong>
                  </label>
                );
              })}

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  marginTop: "22px"
                }}
              >
                <button
                  onClick={() => {
                    setSelectedFood(null);
                    setSelectedVariant(null);
                  }}
                  style={{
                    flex: 1,
                    padding: "12px",
                    background: "#eeeeee",
                    color: "#333",
                    border: "none",
                    borderRadius: "9px",
                    cursor: "pointer"
                  }}
                >
                  Cancel
                </button>

                <button
                  onClick={handleAddToCart}
                  disabled={!selectedVariant}
                  style={{
                    flex: 2,
                    padding: "12px",
                    background: selectedVariant ? "#123d2b" : "#999",
                    color: "white",
                    border: "none",
                    borderRadius: "9px",
                    fontWeight: "bold",
                    cursor: selectedVariant ? "pointer" : "not-allowed"
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
