
const express = require("express");
const router = express.Router();

const {
    addMenuItem,
    getMenuItems,
    updateMenuItem,
    deleteMenuItem
} = require("../controllers/menuController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Get all food items - Public
router.get("/", getMenuItems);

// Add food item - Admin only
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    addMenuItem
);

// Update food item - Admin only
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    updateMenuItem
);

// Delete food item - Admin only
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteMenuItem
);

module.exports = router;
