const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
  res.json({ message: 'Driver login successful', driver: { id: 1, name: 'Driver' } });
});

router.post('/attendance', (req, res) => {
  res.json({ message: 'Attendance marked' });
});

router.post('/shift', (req, res) => {
  res.json({ message: 'Shift updated', status: 'active' });
});

module.exports = router;
