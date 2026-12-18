from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

app = FastAPI(title="Lab 4 - Products API")

# Allow the HTML page to call the API even if it is opened from another
# origin (for example VS Code Live Server on port 5500).
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["GET"])


class Product(BaseModel):
    id: int
    name: str
    description: str
    price: int


# Hardcoded data (a database is optional for this lab)
PRODUCTS = [
    Product(id=1, name="Headphones", description="Comfortable headphones for daily use.", price=2500),
    Product(id=2, name="Smart Watch", description="A simple watch for everyday use.", price=4000),
    Product(id=3, name="Sports Shoes", description="Lightweight shoes for daily comfort.", price=3200),
    Product(id=4, name="Backpack", description="Roomy enough for books and essentials.", price=2100),
    Product(id=5, name="Water Bottle", description="A reusable bottle for your daily routine.", price=750),
    Product(id=6, name="Desk Lamp", description="A handy light for studying at night.", price=1400),
]


# The one and only API route
@app.get("/api/products", response_model=list[Product], status_code=200)
def get_products():
    return PRODUCTS


# Serves public/index.html at http://localhost:8000/ (a static mount, not an API route)
app.mount("/", StaticFiles(directory="public", html=True), name="public")
