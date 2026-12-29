# ShopOnline - Lab Final (CSC336)

Name: Farwa Hussain Pari    Reg. No: FA24-BCS-031

**Personal numbers:** N = 31, P = (31 mod 5) + 8 = 9, Q = (31 mod 5) + 3 = 4, T = 31 x 100 = Rs. 3100

## How to run
Needs Node 20.19+ and MongoDB.
1. Copy `.env.example` to `.env` and set the variables:
   - `MONGO_URI` - MongoDB connection string
   - `SESSION_SECRET` - long random string
   - `PORT` - optional, default 3000
2. `npm install`
3. `npm run seed`
4. `npm start`

## Routes
| Route | What it does |
|---|---|
| GET / | Home page with all products |
| GET /products/:id | Product page, or styled 404 |
| GET /cart | Cart page with totals and shipping |
| POST /cart/add/:id | Add a product to the cart |
| POST /cart/update/:id | Change a quantity (0 or less removes) |
| POST /cart/remove/:id | Remove one item |
| POST /cart/clear | Empty the cart |
| any other URL | Styled 404 page |

## Files changed
- app.js, db.js, config.js, seed.js
- package.json, package-lock.json, .env.example, .gitignore, README.md
- models/Product.js
- routes/pages.js, routes/cart.js
- middleware/locals.js, middleware/requestLogger.js
- utils/formatPrice.js
- views/index.ejs, views/product.ejs, views/cart.ejs, views/404.ejs, views/500.ejs
- views/partials/header.ejs, views/partials/footer.ejs
- public/css/style.css, public/images/, public/vendor/
- FA24-BCS-031-final.pdf
- Removed: index.html, product.html, style.css and the images from the root (moved or converted)

## AI tools used
Claude
