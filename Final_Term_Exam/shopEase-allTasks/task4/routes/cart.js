const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const { Q } = require('../config');
const router = express.Router();

// Go back to the page the form was on
function goBack(req, res) {
  res.redirect(req.get('Referrer') || '/');
}

// POST /cart/add/:id
router.post('/add/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = mongoose.isObjectIdOrHexString(id) ? await Product.findById(id) : null;
    if (!product) {
      req.flash('error', 'That product does not exist');
      return goBack(req, res);
    }
    if (product.stock < 1) {
      req.flash('error', `${product.name} is out of stock`);
      return goBack(req, res);
    }

    // Cards send no quantity, so it is 1. The product page sends one.
    const qty = Number(req.body?.qty ?? 1);
    if (!Number.isInteger(qty) || qty < 1) {
      req.flash('error', 'Quantity must be a whole number of 1 or more');
      return goBack(req, res);
    }

    const cart = req.session.cart || [];
    const productId = product._id.toString();
    const item = cart.find(i => i.productId === productId);
    const newQty = (item ? item.qty : 0) + qty;

    // The limit is Q or the stock, whichever is smaller
    const limit = Math.min(Q, product.stock);
    if (newQty > limit) {
      req.flash('error', `You can have at most ${limit} of ${product.name} in your cart`);
      return goBack(req, res);
    }

    if (item) item.qty = newQty;
    else cart.push({ productId, qty });
    req.session.cart = cart;

    req.flash('success', `${product.name} added to cart`);
    goBack(req, res);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
