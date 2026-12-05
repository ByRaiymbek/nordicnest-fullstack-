const express = require('express');
const { readDB, writeDB } = require('../data/store');
const router = express.Router();

router.get('/orders', (req, res) => {
  const db = readDB();
  const { status } = req.query;
  const orders = status && status !== 'All'
    ? db.orders.filter(o => o.status.toLowerCase() === status.toLowerCase())
    : db.orders;
  res.json(orders);
});

router.post('/orders', (req, res) => {
  const db = readDB();
  const { items, total, paymentMethod, shippingMethod } = req.body;
  const first = items && items[0] ? items[0] : { productId: 'auracam-2k', name: 'AuraCam 2K Indoor Camera', variantLabel: 'Matte White', qty: 1 };
  const product = db.products.find(p => p.id === first.productId);
  const newOrder = {
    id: 'NN' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + Math.floor(100 + Math.random() * 900),
    storeName: product ? product.brandName : 'NordicNest Official',
    status: 'Processing',
    productId: first.productId,
    productName: first.name || (product ? product.name : 'Smart Home Device'),
    variant: first.variantLabel || 'Standard',
    qty: items.reduce((sum, i) => sum + (i.qty || 1), 0),
    total: Number(total || 0),
    paymentMethod: paymentMethod || 'Visa ending 4242',
    shippingMethod: shippingMethod || 'Standard Free (3–5 business days)',
    image: product ? product.image : './assets/auracam-2k.jpg',
    trackingStep: 1,
    estimatedDelivery: 'Within 3–5 business days',
    createdAt: new Date().toISOString()
  };
  db.orders.unshift(newOrder);
  db.cart = db.cart.filter(c => !c.selected);
  writeDB(db);
  res.status(201).json(newOrder);
});

router.post('/returns', (req, res) => {
  const db = readDB();
  const { orderId, productName, reason, value } = req.body;
  const record = {
    id: 'RET-' + Date.now(),
    orderId,
    productName,
    reason,
    value,
    status: 'Requested',
    createdAt: new Date().toISOString()
  };
  db.returns.unshift(record);
  writeDB(db);
  res.status(201).json(record);
});

router.post('/reviews', (req, res) => {
  const db = readDB();
  const { productId, productName, rating, comment } = req.body;
  const record = {
    id: 'REV-' + Date.now(),
    productId,
    productName,
    rating: Number(rating || 5),
    comment: comment || '',
    status: 'Submitted for moderation',
    createdAt: new Date().toISOString()
  };
  db.reviews.unshift(record);
  writeDB(db);
  res.status(201).json(record);
});

module.exports = router;
