const express = require('express');
const axios = require('axios');

const router = express.Router();

// Mock market data for demo
const mockStocks = {
  'AAPL': { price: 175.43, change: 2.15, changePercent: 1.24 },
  'GOOGL': { price: 2847.63, change: -15.32, changePercent: -0.53 },
  'MSFT': { price: 338.11, change: 4.87, changePercent: 1.46 },
  'TSLA': { price: 248.50, change: -3.21, changePercent: -1.27 },
  'AMZN': { price: 3342.88, change: 12.45, changePercent: 0.37 },
  'RELIANCE': { price: 2456.75, change: 18.30, changePercent: 0.75 },
  'TCS': { price: 3678.90, change: -22.15, changePercent: -0.60 },
  'INFY': { price: 1456.25, change: 8.75, changePercent: 0.61 }
};

router.get('/search/:query', (req, res) => {
  const query = req.params.query.toUpperCase();
  const results = Object.keys(mockStocks)
    .filter(symbol => symbol.includes(query))
    .map(symbol => ({
      symbol,
      name: symbol,
      ...mockStocks[symbol]
    }));
  res.json(results);
});

router.get('/quote/:symbol', (req, res) => {
  const symbol = req.params.symbol.toUpperCase();
  const data = mockStocks[symbol];
  
  if (!data) {
    return res.status(404).json({ message: 'Stock not found' });
  }
  
  res.json({ symbol, ...data });
});

router.get('/trending', (req, res) => {
  const trending = Object.keys(mockStocks).slice(0, 6).map(symbol => ({
    symbol,
    name: symbol,
    ...mockStocks[symbol]
  }));
  res.json(trending);
});

module.exports = router;