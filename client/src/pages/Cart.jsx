
import React, { useContext, useState } from "react";

import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useContext(CartContext);

  const { placeOrder } = useContext(OrderContext);

  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const getPrice = (item) => item.price || 0;

  const total = cart.reduce(
    (sum, item) => sum + getPrice(item) * item.quantity,
    0
  );

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      setMessage("Your cart is empty!");
      return;
    }

    setMessage("");
    setLoading(true);

    try {
      await placeOrder(cart);

      clearCart();
      navigate("/orders");

    } catch (error) {
      setMessage(error.message || "Unable to place order");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "25px" }}>
      <h2>My Cart</h2>

      {message && (
        <p style={{ color: "red" }}>{message}</p>
      )}

      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                marginBottom: "20px",
                padding: "15px",
                background: "white",
                borderRadius: "10px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <h3>{item.name}</h3>

                {item.variantName && (
                  <p>{item.variantName}</p>
                )}

                <p>₹{getPrice(item)} each</p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <button
                  onClick={() => decreaseQuantity(item.id)}
                >
                  −
                </button>

                <strong>{item.quantity}</strong>

                <button
                  onClick={() => increaseQuantity(item.id)}
                >
                  +
                </button>
              </div>

              <strong>
                ₹{getPrice(item) * item.quantity}
              </strong>

              <button
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Total Amount: ₹{total}</h3>

          <button
            onClick={clearCart}
            disabled={loading}
          >
            Clear Cart
          </button>

          <button
            onClick={handlePlaceOrder}
            disabled={loading}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
