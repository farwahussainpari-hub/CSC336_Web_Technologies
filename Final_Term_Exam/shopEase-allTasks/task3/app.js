require('dotenv').config();
const path = require('path');
const express = require('express');
const connectDB = require('./db');
const pageRoutes = require('./routes/pages');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', pageRoutes);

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
