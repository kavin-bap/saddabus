const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json([
    { id: 1, type: 'arrival', message: 'Bus is arriving soon' },
    { id: 2, type: 'delay', message: 'Bus is delayed' }
  ]);
});

module.exports = router;
