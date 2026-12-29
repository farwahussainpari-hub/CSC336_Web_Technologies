const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const { Q, T } = require('../config');
const router = express.Router();

// Go back to the page the form was on
function goBack(req, res) {
  res.redirect(req.get('Referrer') || '/');
}

const SHIPPING_FEE = 200;

// GET /cart
router.get('/', async (req, res, next) => {
  try {
    const cart = req.session.cart || [];

    // One query for all the products in the cart
    const products = await Product.find({ _id: { $in: cart.map(i => i.productId) } });

    // Drop products that were deleted from the database
    const existing = cart.filter(i => products.some(p => p._id.toString() === i.productId));
    if (existing.length < cart.length) {
      req.session.cart = existing;
      req.flash('error', 'A product in your cart is no longer available and was removed');
      return res.redirect('/cart'); // reload so the message shows now
    }

    const items = cart
      .map(i => ({ product: products.find(p => p._id.toString() === i.productId), qty: i.qty }))
      .map(i => ({ ...i, lineTotal: i.product.price * i.qty }));

    const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
    const shipping = subtotal >= T ? 0 : SHIPPING_FEE;

    res.render('cart', {
      title: 'Cart',
      activePage: 'cart',
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      amountToFree: subtotal < T ? T - subtotal : 0
    });
  } catch (err) {
    next(err);
  }
});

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

// Takes one product out of the session cart
function removeFromCart(req, id) {
  req.session.cart = (req.session.cart || []).filter(i => i.productId !== id);
}

// POST /cart/update/:id
router.post('/update/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = (req.session.cart || []).find(i => i.productId === id);
    if (!item) {
      req.flash('error', 'That product is not in your cart');
      return res.redirect('/cart');
    }

    const raw = String(req.body?.qty ?? '').trim();
    const qty = Number(raw);
    if (raw === '' || !Number.isInteger(qty)) {
      req.flash('error', 'Quantity must be a whole number');
      return res.redirect('/cart');
    }

    if (qty <= 0) {
      removeFromCart(req, id);
      req.flash('success', 'Item removed from cart');
      return res.redirect('/cart');
    }

    const product = await Product.findById(id);
    if (!product) {
      removeFromCart(req, id);
      req.flash('error', 'A product in your cart is no longer available and was removed');
      return res.redirect('/cart');
    }

    const limit = Math.min(Q, product.stock);
    if (qty > limit) {
      req.flash('error', `You can have at most ${limit} of ${product.name} in your cart`);
      return res.redirect('/cart');
    }

    item.qty = qty;
    req.flash('success', 'Cart updated');
    res.redirect('/cart');
  } catch (err) {
    next(err);
  }
});

// POST /cart/remove/:id
router.post('/remove/:id', (req, res) => {
  removeFromCart(req, req.params.id);
  req.flash('success', 'Item removed from cart');
  res.redirect('/cart');
});

// POST /cart/clear
router.post('/clear', (req, res) => {
  req.session.cart = [];
  req.flash('success', 'Cart cleared');
  res.redirect('/cart');
});

module.exports = router;
