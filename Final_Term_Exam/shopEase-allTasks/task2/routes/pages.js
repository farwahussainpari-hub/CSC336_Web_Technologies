const express = require('express');
const router = express.Router();

// Home page
router.get('/', (req, res) => {
  res.render('index', { title: 'Home', activePage: 'home' });
});

// Product page (real data is added in Task 3)
router.get('/products/:id', (req, res) => {
  res.render('product', { title: 'Headphones', activePage: '' });
});

module.exports = router;
