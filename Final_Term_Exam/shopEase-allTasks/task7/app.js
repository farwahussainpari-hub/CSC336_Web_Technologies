require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const connectDB = require('./db');
const pageRoutes = require('./routes/pages');
const cartRoutes = require('./routes/cart');
const setLocals = require('./middleware/locals');
const requestLogger = require('./middleware/requestLogger');
const formatPrice = require('./utils/formatPrice');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.locals.formatPrice = formatPrice; // usable in every view
app.use(requestLogger); // first, so every request is timed
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false })); // reads form fields into req.body

if (!process.env.SESSION_SECRET) {
  console.error('SESSION_SECRET is missing. Add it to your .env file.');
  process.exit(1);
}

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 60 * 60 * 1000 } // 1 hour
}));
app.use(flash());
app.use(setLocals); // must come before the routes

app.use('/', pageRoutes);
app.use('/cart', cartRoutes);

// Catch-all 404: runs only if no route above matched
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page not found', activePage: '', heading: 'Page not found' });
});

// Error handler: four parameters, registered last
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(500).render('500', { title: 'Server error', activePage: '' });
});

// Start listening only after the database is connected
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});
