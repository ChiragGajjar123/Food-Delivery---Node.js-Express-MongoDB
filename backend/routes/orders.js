const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Place Order
router.post('/', async (req, res) => {
  try {
    const { userId, items, shippingAddress, paymentMethod, totalAmount } = req.body;
    
    // Process items from cart to order format
    const orderItems = items.map(i => ({
      food: i.foodId,
      quantity: i.quantity
    }));

    const order = new Order({
      user: userId,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      totalAmount
    });
    
    await order.save();
    res.status(201).json({ message: 'Order Placed!', orderId: order._id });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

module.exports = router;
