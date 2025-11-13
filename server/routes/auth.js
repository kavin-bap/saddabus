const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
  res.json({ message: 'Login successful', token: 'sample-token' });
});

router.post('/signup', (req, res) => {
  res.json({ message: 'Signup successful', user: { id: 1, name: 'User' } });
});

router.post('/social', (req, res) => {
  res.json({ message: 'Social login successful', provider: 'google' });
});

module.exports = router;
