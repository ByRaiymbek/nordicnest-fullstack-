const express = require('express');
const { readDB, writeDB } = require('../data/store');
const router = express.Router();

router.get('/cart', (req, res) => {
  const db = readDB();
  res.json(db.cart);
});

router.post('/cart', (req, res) => {
  const db = readDB();
  const { productId, variantLabel, price, qty = 1 } = req.body;
  const existing = db.cart.find(c => c.productId === productId && c.variantLabel === variantLabel);
  if (existing) {
    existing.qty += qty;
    existing.selected = true;
  } else {
    db.cart.push({
      id: 'c_' + Date.now(),
      productId,
      variantLabel,
      price,
      qty,
      selected: true
    });
  }
  writeDB(db);
  res.status(201).json(db.cart);
});

router.patch('/cart/:itemId', (req, res) => {
  const db = readDB();
  const item = db.cart.find(c => c.id === req.params.itemId);
  if (!item) return res.status(404).json({ error: 'Cart item not found' });
  if (typeof req.body.qty === 'number') item.qty = Math.max(1, req.body.qty);
  if (typeof req.body.selected === 'boolean') item.selected = req.body.selected;
  writeDB(db);
  res.json(db.cart);
});

router.delete('/cart/:itemId', (req, res) => {
  const db = readDB();
  db.cart = db.cart.filter(c => c.id !== req.params.itemId);
  writeDB(db);
  res.json(db.cart);
});

router.delete('/cart', (req, res) => {
  const db = readDB();
  db.cart = [];
  writeDB(db);
  res.json([]);
});

router.get('/coupons', (req, res) => {
  const db = readDB();
  res.json(db.coupons);
});

router.post('/coupons/claim', (req, res) => {
  const db = readDB();
  const { code } = req.body;
  const coupon = db.coupons.find(c => c.code === code);
  if (!coupon) return res.status(404).json({ error: 'Coupon not found' });
  coupon.claimed = true;
  if (req.body.apply) {
    db.coupons.forEach(c => { c.applied = c.code === code; });
  }
  writeDB(db);
  res.json(db.coupons);
});

module.exports = router;
