const express = require('express');
const router = express.Router();

router.get('/location', (req, res) => {
  res.json({ lat: 40.7128, lng: -74.0060 });
});

router.get('/eta', (req, res) => {
  res.json([
    { stop: 'Stop 1', eta: '5 mins' },
    { stop: 'Stop 2', eta: '10 mins' },
    { stop: 'Stop 3', eta: '15 mins' }
  ]);
});

router.get('/occupancy', (req, res) => {
  res.json({ availableSeatsPercent: 75 });
});

module.exports = router;
