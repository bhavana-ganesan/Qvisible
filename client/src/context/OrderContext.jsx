
import React, {
  createContext,
  useState,
  useEffect,
  useContext
} from "react";

import { AuthContext } from "./AuthContext";

export const OrderContext = createContext();

const API_URL = "http://localhost:5000/api/orders";

// Convert backend order data into the format used by frontend pages
const formatOrder = (order) => ({
  id: order._id,
  queueNumber: order.tokenNumber,
  items: order.items,
  total: order.totalAmount,
  date: new Date(order.createdAt).toLocaleString(),
  status: order.status,
  waitTime: null
});

export const OrderProvider = ({ children }) => {
  const { token } = useContext(AuthContext);

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // LOAD ORDERS FROM MONGODB
  useEffect(() => {
    if (!token) {
      setOrders([]);
      return;
    }

    const fetchOrders = async () => {
      setLoadingOrders(true);

      try {
        const response = await fetch(
          `${API_URL}/my-orders`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to load orders");
        }

        setOrders(result.data.map(formatOrder));

      } catch (error) {
        console.error("Fetch orders error:", error);
      } finally {
        setLoadingOrders(false);
      }
    };

    fetchOrders();
  }, [token]);

  // PLACE NEW ORDER
  const placeOrder = async (cart) => {
    if (!token) {
      throw new Error("Please log in before placing an order");
    }

    const orderItems = cart.map((item) => ({
      menuItem: item.menuItem,
      variantName: item.variantName || "",
      quantity: item.quantity
    }));

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        items: orderItems
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Order placement failed");
    }

    const newOrder = formatOrder(result.data);

    setOrders((previousOrders) => [
      newOrder,
      ...previousOrders
    ]);

    return newOrder;
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        placeOrder,
        loadingOrders
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};
