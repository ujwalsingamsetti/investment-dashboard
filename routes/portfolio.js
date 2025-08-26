const express = require('express');
const Portfolio = require('../models/Portfolio');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.find({ userId: req.user._id });
    const totalValue = portfolio.reduce((sum, item) => sum + (item.quantity * item.currentPrice), 0);
    const totalInvested = portfolio.reduce((sum, item) => sum + (item.quantity * item.avgPrice), 0);
    const pnl = totalValue - totalInvested;

    res.json({
      holdings: portfolio,
      summary: {
        totalValue: totalValue.toFixed(2),
        totalInvested: totalInvested.toFixed(2),
        pnl: pnl.toFixed(2),
        pnlPercentage: totalInvested > 0 ? ((pnl / totalInvested) * 100).toFixed(2) : 0
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/analytics', auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.find({ userId: req.user._id });
    const sectorData = portfolio.map(item => ({
      symbol: item.symbol,
      value: item.quantity * item.currentPrice,
      percentage: 0
    }));

    const totalValue = sectorData.reduce((sum, item) => sum + item.value, 0);
    sectorData.forEach(item => {
      item.percentage = totalValue > 0 ? ((item.value / totalValue) * 100).toFixed(2) : 0;
    });

    res.json({ sectorAllocation: sectorData });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;