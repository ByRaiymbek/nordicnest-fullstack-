const express = require('express');
const { readDB, writeDB } = require('../data/store');
const router = express.Router();

router.get('/account', (req, res) => {
  const db = readDB();
  res.json({
    user: db.user,
    wishlist: db.wishlist,
    connectedDevices: db.connectedDevices,
    notifications: db.notifications,
    consultations: db.consultations
  });
});

router.patch('/account/address', (req, res) => {
  const db = readDB();
  db.user.address = { ...db.user.address, ...req.body };
  writeDB(db);
  res.json(db.user.address);
});

router.patch('/account/payment', (req, res) => {
  const db = readDB();
  const { id } = req.body;
  db.user.paymentMethods.forEach(pm => { pm.selected = pm.id === id; });
  writeDB(db);
  res.json(db.user.paymentMethods);
});

router.post('/wishlist/toggle', (req, res) => {
  const db = readDB();
  const { productId } = req.body;
  if (db.wishlist.includes(productId)) {
    db.wishlist = db.wishlist.filter(id => id !== productId);
  } else {
    db.wishlist.push(productId);
  }
  db.user.stats.wishlist = db.wishlist.length;
  writeDB(db);
  res.json(db.wishlist);
});

router.get('/consultations', (req, res) => {
  const db = readDB();
  res.json(db.consultations);
});

router.post('/consultations', (req, res) => {
  const db = readDB();
  const booking = {
    id: 'CON-' + Date.now(),
    ...req.body,
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };
  db.consultations.unshift(booking);
  writeDB(db);
  res.status(201).json(booking);
});

router.post('/consultations/estimate', (req, res) => {
  const { sqFt = 1850, roomPackage = 'Bedroom' } = req.body;
  const base = roomPackage === 'Full Home' ? 1290 : roomPackage === 'Living Room' ? 629 : 489;
  const areaFactor = Math.max(0, Math.round((Number(sqFt) - 1200) * 0.12));
  res.json({
    roomPackage,
    sqFt: Number(sqFt),
    estimatedTotal: base + areaFactor,
    savings: roomPackage === 'Full Home' ? 280 : 110,
    installDays: roomPackage === 'Full Home' ? 2 : 1
  });
});

module.exports = router;
