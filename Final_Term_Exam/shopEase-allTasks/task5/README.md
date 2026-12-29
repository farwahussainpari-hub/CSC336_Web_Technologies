# ShopOnline - Lab Final (CSC336)

Name: farwa hussain pari    Reg. No: FA24-BCS-031
N = 31    P = (31 mod 5) + 8 = 9    Q = (31 mod 5) + 3 = 4    T = 31 x 100 = 3100

## How to run
1. Copy `.env.example` to `.env` and set `MONGO_URI` (and `PORT` if needed)
2. `npm install`
3. `npm run seed`
4. `npm start`

## Routes
- `GET /` - home page with all products
- `GET /products/:id` - single product page (styled 404 if invalid or missing)

## Files changed (Tasks 1-3)
app.js, db.js, config.js, seed.js, models/Product.js, routes/pages.js, package.json,
.env.example, .gitignore, views/ (index, product, 404, 500, partials/header, partials/footer),
public/ (css/style.css, images/, vendor/)

## AI tools used
Claude
