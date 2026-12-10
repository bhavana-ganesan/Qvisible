
const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Student - Place order
router.post(
  "/",
  authMiddleware,
  placeOrder
);

// Student - View own orders
router.get(
  "/my-orders",
  authMiddleware,
  getMyOrders
);

// Admin - View all orders
router.get(
  "/all",
  authMiddleware,
  roleMiddleware("admin"),
  getAllOrders
);

// Admin - Update order status
router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware("admin"),
  updateOrderStatus
);

module.exports = router;
