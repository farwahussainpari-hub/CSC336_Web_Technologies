# Lab 4 — Your First API Endpoint (FastAPI)

One route: `GET /api/products` → JSON array of 6 products, status `200`.

## Run
    pip install -r requirements.txt
    python -m uvicorn main:app --reload --port 8000

(On Windows you can use `py -m pip ...` and `py -m uvicorn ...`.)

- Raw JSON: http://localhost:8000/api/products
- Page that fetches it: http://localhost:8000/
- Auto docs (bonus): http://localhost:8000/docs

## Files
- `main.py` – server and the single API route
- `public/index.html` – plain HTML page that `fetch`es the endpoint and renders the list
