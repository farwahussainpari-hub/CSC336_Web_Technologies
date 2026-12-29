const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const router = express.Router();

// Home page: all products from the database
router.get('/', async (req, res, next) => {
  try {
    const products = await Product.find();
    res.render('index', { title: 'Home', activePage: 'home', products });
  } catch (err) {
    next(err); // goes to the error handler in app.js
  }
});

function productNotFound(res) {
  res.status(404).render('404', { title: 'Product not found', activePage: '', heading: 'Product not found' });
}

// Single product page
router.get('/products/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    // An invalid ID would make findById throw, so check the format first
    if (!mongoose.isObjectIdOrHexString(id)) return productNotFound(res);

    const product = await Product.findById(id);
    if (!product) return productNotFound(res);

    res.render('product', { title: product.name, activePage: '', product });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
