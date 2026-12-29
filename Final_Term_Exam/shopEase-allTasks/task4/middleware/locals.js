// Makes flash messages available to every view
function setLocals(req, res, next) {
  // Reading a flash message also removes it, so it is shown only once
  res.locals.flash = {
    success: req.flash('success'),
    error: req.flash('error')
  };
  next();
}

module.exports = setLocals;
