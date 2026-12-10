
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Menu = require("./models/Menu");

const menuItems = [
  {
    name: "Pizza",
    category: "Fast Food",
    price: 100,
    description: "Freshly baked veg and chicken pizzas",
    available: true,
    hasVariants: true,
    variants: [
      { name: "Margherita", price: 100 },
      { name: "Corn Cheese", price: 130 },
      { name: "Paneer Tikka", price: 150 },
      { name: "Chicken Sausage", price: 150 },
      { name: "Chicken Tikka", price: 170 },
      { name: "BBQ Chicken", price: 180 }
    ]
  },
  {
    name: "Burger",
    category: "Fast Food",
    price: 60,
    description: "Delicious veg and chicken burgers",
    available: true,
    hasVariants: true,
    variants: [
      { name: "Classic Veg", price: 60 },
      { name: "Paneer", price: 100 },
      { name: "Double Cheese", price: 90 },
      { name: "Chicken Cheese", price: 120 },
      { name: "Chicken Tandoori", price: 130 },
      { name: "Crispy Chicken", price: 120 }
    ]
  },
  {
    name: "Waffles",
    category: "Desserts",
    price: 110,
    description: "Delicious waffles with chocolate toppings",
    available: true,
    hasVariants: true,
    variants: [
      { name: "White Chocolate", price: 120 },
      { name: "Oreo", price: 110 }
    ]
  },
  {
    name: "Sandwich",
    category: "Snacks",
    price: 50,
    description: "Freshly prepared sandwiches",
    available: true,
    hasVariants: true,
    variants: [
      { name: "Veg Sandwich", price: 50 },
      { name: "Corn Cheese", price: 70 },
      { name: "Paneer", price: 90 },
      { name: "Egg Mayo", price: 90 },
      { name: "Chicken Mayo", price: 110 },
      { name: "Chicken Tikka", price: 120 },
      { name: "Grilled Chicken", price: 130 }
    ]
  },
  {
    name: "Pasta",
    category: "Fast Food",
    price: 90,
    description: "Creamy and delicious pasta",
    available: true,
    hasVariants: true,
    variants: [
      { name: "Red Sauce", price: 90 },
      { name: "White Sauce", price: 100 },
      { name: "Alfredo", price: 130 },
      { name: "Chicken White Sauce", price: 140 },
      { name: "Chicken Alfredo", price: 160 }
    ]
  },
  {
    name: "Fries",
    category: "Snacks",
    price: 50,
    description: "Crispy snacks and loaded fries",
    available: true,
    hasVariants: true,
    variants: [
      { name: "Classic Salted", price: 50 },
      { name: "Potato Wedges", price: 80 },
      { name: "Cheese", price: 90 },
      { name: "Chicken Popcorn", price: 120 },
      { name: "Chicken Loaded Fries", price: 150 }
    ]
  },
  {
    name: "Milkshake",
    category: "Beverages",
    price: 60,
    description: "Refreshing and delicious milkshakes",
    available: true,
    hasVariants: true,
    variants: [
      { name: "Vanilla", price: 60 },
      { name: "Chocolate", price: 70 },
      { name: "Strawberry", price: 70 },
      { name: "Mango", price: 70 },
      { name: "Butterscotch", price: 75 },
      { name: "Cold Coffee", price: 80 },
      { name: "Oreo", price: 90 },
      { name: "KitKat", price: 90 },
      { name: "Nutella", price: 110 }
    ]
  }
];

const seedMenu = async () => {
  try {
    await connectDB();

    for (const item of menuItems) {
      await Menu.updateOne(
        { name: item.name },
        { $set: item },
        { upsert: true }
      );
    }

    console.log("CanteenQ menu updated successfully!");
  } catch (error) {
    console.log("Error updating menu:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedMenu();
