// Runs before the routes: gives every view the cart count and flash messages
function setLocals(req, res, next) {
  const cart = req.session.cart || [];
  res.locals.cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  // Reading a flash message also removes it, so it is shown only once
  res.locals.flash = {
    success: req.flash('success'),
    error: req.flash('error')
  };
  next();
}

module.exports = setLocals;
