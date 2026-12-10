
const Order = require("../models/Order");
const Menu = require("../models/Menu");

// PLACE NEW ORDER
const placeOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please add food items to your order"
      });
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const menuItem = await Menu.findById(item.menuItem);

      if (!menuItem || !menuItem.available) {
        return res.status(400).json({
          success: false,
          message: "One or more food items are unavailable"
        });
      }

      const quantity = Number(item.quantity);

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          success: false,
          message: "Invalid item quantity"
        });
      }

      let itemPrice = menuItem.price;
      let variantName = "";

      // Check selected variety
      if (item.variantName) {
        const selectedVariant = menuItem.variants.find(
          (variant) =>
            variant.name === item.variantName && variant.available
        );

        if (!selectedVariant) {
          return res.status(400).json({
            success: false,
            message: "Selected food variety is unavailable"
          });
        }

        itemPrice = selectedVariant.price;
        variantName = selectedVariant.name;

      } else if (menuItem.hasVariants) {
        return res.status(400).json({
          success: false,
          message: "Please select a food variety"
        });
      }

      totalAmount += itemPrice * quantity;

      orderItems.push({
        menuItem: menuItem._id,
        name: menuItem.name,
        variantName,
        price: itemPrice,
        quantity
      });
    }

    // Generate queue token
    const lastOrder = await Order.findOne()
      .sort({ tokenNumber: -1 });

    const tokenNumber = lastOrder
      ? lastOrder.tokenNumber + 1
      : 1;

    // Save order in MongoDB
    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      totalAmount,
      tokenNumber
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: order
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET LOGGED-IN USER'S ORDERS
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: orders
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET ALL ORDERS - ADMIN
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: orders
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// UPDATE ORDER STATUS - ADMIN
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Preparing",
      "Ready",
      "Completed",
      "Cancelled"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status"
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true
      }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      data: order
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


module.exports = {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
};
