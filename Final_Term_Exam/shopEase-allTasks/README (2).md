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
| File | Change |
|---|---|
| app.js | Express server, middleware, 404 and error handlers |
| db.js | MongoDB connection |
| config.js | Personal numbers N, P, Q, T |
| seed.js | Inserts the 9 products |
| package.json, package-lock.json | Dependencies and scripts |
| .env.example, .gitignore | Environment placeholders and ignored files |
| README.md | This file |
| models/Product.js | Product schema |
| routes/pages.js | Home and product routes |
| routes/cart.js | Cart routes |
| middleware/locals.js | Cart count and flash messages |
| middleware/requestLogger.js | Request log |
| utils/formatPrice.js | Two-decimal prices |
| views/index.ejs, views/product.ejs | Converted from index.html and product.html |
| views/cart.ejs, views/404.ejs, views/500.ejs | New pages |
| views/partials/header.ejs, views/partials/footer.ejs | Shared header and footer |
| public/css/style.css | Moved from style.css, with cart styles added |
| public/images/backpack_img.jpg, desklamp_img.jpg, headphones_img.jpg, notebook_img.jpg, smartwatch_img.jpg, sport_shoes_img.jpg, travelbag_img.jpg, waterbottle_img.jpg | Moved product images |
| public/images/no_image.svg | Placeholder image |
| public/vendor/bootstrap.min.css, bootstrap.bundle.min.js | Local Bootstrap files |
| FA24-BCS-031-final.pdf | Submission report |
| index.html, product.html, style.css, root images | Removed after moving or converting |

## AI tools used
Claude
