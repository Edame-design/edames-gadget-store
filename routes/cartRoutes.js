const express = require("express");
const router = express.Router();

const Cart = require("../models/Cart");

// ===============================
// ADD TO CART
// ===============================
router.post("/", async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const existingItem = await Cart.findOne({ productId });

    if (existingItem) {
      existingItem.quantity += quantity || 1;
      await existingItem.save();

      return res.status(200).json({
        message: "Cart updated (quantity increased)",
        cartItem: existingItem
      });
    }

    const cartItem = await Cart.create({
      productId,
      quantity: quantity || 1
    });

    res.status(201).json({
      message: "Item added to cart",
      cartItem
    });

  } catch (err) {
    res.status(400).json({
      message: "Error adding to cart",
      error: err.message
    });
  }
});

// ===============================
// GET CART ITEMS (with product details)
// ===============================
router.get("/", async (req, res) => {
  try {
    const cart = await Cart.find().populate("productId");
    res.json(cart);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching cart",
      error: err.message
    });
  }
});

// GET CART TOTAL
router.get("/total", async (req, res) => {
  try {
    const cartItems = await Cart.find().populate("productId");

    let total = 0;

    cartItems.forEach(item => {
      total += item.productId.price * item.quantity;
    });

    res.json({
      totalItems: cartItems.length,
      totalPrice: total
    });

  } catch (err) {
    res.status(500).json({
      message: "Error calculating total",
      error: err.message
    });
  }
});

// REMOVE ITEM FROM CART
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Cart.findByIdAndDelete(req.params.id);

    if (!deletedItem) {
      return res.status(404).json({
        message: "Cart item not found"
      });
    }

    res.json({
      message: "Item removed from cart",
      deletedItem
    });

  } catch (err) {
    res.status(500).json({
      message: "Error removing item",
      error: err.message
    });
  }
});

module.exports = router;