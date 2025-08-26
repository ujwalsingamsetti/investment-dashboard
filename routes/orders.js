const express = require('express');
const Order = require('../models/Order');
const Portfolio = require('../models/Portfolio');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { symbol, type, quantity, price } = req.body;
    const totalAmount = quantity * price;

    if (type === 'BUY' && req.user.balance < totalAmount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    const order = new Order({ userId: req.user._id, symbol, type, quantity, price });
    await order.save();

    // Update portfolio and balance
    if (type === 'BUY') {
      await User.findByIdAndUpdate(req.user._id, { $inc: { balance: -totalAmount } });
      
      const existingHolding = await Portfolio.findOne({ userId: req.user._id, symbol });
      if (existingHolding) {
        const newQuantity = existingHolding.quantity + quantity;
        const newAvgPrice = ((existingHolding.quantity * existingHolding.avgPrice) + totalAmount) / newQuantity;
        await Portfolio.findByIdAndUpdate(existingHolding._id, {
          quantity: newQuantity,
          avgPrice: newAvgPrice,
          currentPrice: price
        });
      } else {
        await new Portfolio({ userId: req.user._id, symbol, quantity, avgPrice: price, currentPrice: price }).save();
      }
    } else {
      const holding = await Portfolio.findOne({ userId: req.user._id, symbol });
      if (!holding || holding.quantity < quantity) {
        return res.status(400).json({ message: 'Insufficient shares' });
      }
      
      await User.findByIdAndUpdate(req.user._id, { $inc: { balance: totalAmount } });
      
      if (holding.quantity === quantity) {
        await Portfolio.findByIdAndDelete(holding._id);
      } else {
        await Portfolio.findByIdAndUpdate(holding._id, { $inc: { quantity: -quantity } });
      }
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;