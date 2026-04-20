const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Food = require('../models/Food');

// GET cart for a user
router.get('/:userId', async (req, res) => {
  try {
    console.log(`Fetching cart for user: ${req.params.userId}`);
    const cart = await Cart.findOne({ userId: req.params.userId }).populate('items.foodId');
    if (!cart) {
      console.log('No cart found for this user');
      return res.json([]);
    }
    // Map to the shape the frontend expects: { food, quantity }
    const items = cart.items
      .filter(item => item.foodId) // filter out any deleted foods
      .map(item => ({
        food: item.foodId,
        quantity: item.quantity
      }));
    console.log(`Found ${items.length} items in cart`);
    res.json(items);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ message: 'Server Error', error });
  }
});

// SAVE/UPDATE entire cart for a user
router.put('/:userId', async (req, res) => {
  try {
    const { items } = req.body; // items: [{ foodId, quantity }]
    console.log(`Saving cart for user: ${req.params.userId}`, items);
    let cart = await Cart.findOne({ userId: req.params.userId });
    if (cart) {
      cart.items = items;
      await cart.save();
      console.log('Existing cart updated');
    } else {
      cart = new Cart({ userId: req.params.userId, items });
      await cart.save();
      console.log('New cart created');
    }
    res.json({ message: 'Cart saved' });
  } catch (error) {
    console.error('Error saving cart:', error);
    res.status(500).json({ message: 'Server Error', error });
  }
});

module.exports = router;
