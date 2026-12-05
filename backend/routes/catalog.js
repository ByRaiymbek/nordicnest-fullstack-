const express = require('express');
const { readDB, writeDB } = require('../data/store');
const router = express.Router();

router.get('/products', (req, res) => {
  const db = readDB();
  let items = [...db.products];
  const { q, category, brand, compat, sort } = req.query;

  if (q) {
    const query = q.toLowerCase();
    items = items.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.subtitle.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
  }
  if (category && category !== 'All' && category !== 'Featured') {
    items = items.filter(p => p.category.toLowerCase() === category.toLowerCase() || p.subCategory.toLowerCase() === category.toLowerCase());
  }
  if (brand) {
    items = items.filter(p => p.brandId === brand);
  }
  if (compat && compat !== 'All') {
    items = items.filter(p => p.compatibility.includes(compat));
  }
  if (sort === 'price_asc') items.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') items.sort((a, b) => b.price - a.price);
  if (sort === 'top_rated') items.sort((a, b) => b.rating - a.rating);

  res.json(items);
});

router.get('/products/:id', (req, res) => {
  const db = readDB();
  const product = db.products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

router.get('/brands', (req, res) => {
  const db = readDB();
  res.json(db.brands);
});

router.post('/brands/:id/follow', (req, res) => {
  const db = readDB();
  const brand = db.brands.find(b => b.id === req.params.id);
  if (!brand) return res.status(404).json({ error: 'Brand not found' });
  brand.following = !brand.following;
  writeDB(db);
  res.json(brand);
});

router.get('/bundles', (req, res) => {
  const db = readDB();
  res.json(db.bundles);
});

module.exports = router;
