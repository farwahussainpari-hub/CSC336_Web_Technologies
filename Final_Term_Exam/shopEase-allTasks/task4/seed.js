require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./db');
const Product = require('./models/Product');
const { P } = require('./config');

// 12 products are listed because P can be at most 12. Only the first P are inserted.
const products = [
  { name: 'Headphones', price: 2500, category: 'Electronics', image: '/images/headphones_img.jpg',
    description: 'Comfortable over-ear headphones for music, online classes and everyday use.' },
  { name: 'Smart Watch', price: 4000, category: 'Electronics', image: '/images/smartwatch_img.jpg',
    description: 'A simple watch with a round display for everyday use.' },
  { name: 'Sports Shoes', price: 3200, category: 'Accessories', image: '/images/sport_shoes_img.jpg',
    description: 'Lightweight shoes for daily comfort.' },
  { name: 'Travel Bag', price: 1800, category: 'Accessories', image: '/images/travelbag_img.jpg',
    description: 'A wheeled bag with a pull handle for short trips.' },
  { name: 'Backpack', price: 2100, category: 'Accessories', image: '/images/backpack_img.jpg',
    description: 'Roomy enough for books and essentials.' },
  { name: 'Water Bottle', price: 750, category: 'Study & Home', image: '/images/waterbottle_img.jpg',
    description: 'A reusable bottle with time markings for your daily routine.' },
  { name: 'Notebook Set', price: 500, category: 'Study & Home', image: '/images/notebook_img.jpg',
    description: 'Simple notebooks for classes and notes.' },
  { name: 'Desk Lamp', price: 1400, category: 'Study & Home', image: '/images/desklamp_img.jpg',
    description: 'A handy light with a bendable neck for studying at night.' },
  { name: 'Wireless Mouse', price: 1200, category: 'Electronics', image: '/images/no_image.svg',
    description: 'A compact wireless mouse for laptops.' },
  { name: 'Power Bank', price: 2800, category: 'Electronics', image: '/images/no_image.svg',
    description: 'A portable charger for your phone on busy days.' },
  { name: 'Pencil Case', price: 350, category: 'Study & Home', image: '/images/no_image.svg',
    description: 'Keeps pens and pencils together in your bag.' },
  { name: 'Sunglasses', price: 900, category: 'Accessories', image: '/images/no_image.svg',
    description: 'Simple sunglasses for sunny days.' }
];

async function seed() {
  await connectDB();
  try {
    await Product.deleteMany({});   // clear first, so re-running never duplicates
    await Product.insertMany(products.slice(0, P));
    console.log(`Seeded ${P} products`);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
