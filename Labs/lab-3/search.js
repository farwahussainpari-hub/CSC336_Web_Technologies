const products = [
    "Headphones", "Smart Watch", "Sports Shoes", "Travel Bag", "Backpack",
    "Water Bottle", "Notebook Set", "Desk Lamp", "Bluetooth Speaker", "Phone Case"
];

const searchInput = document.getElementById("search");
const list = document.getElementById("product-list");
const count = document.getElementById("count");

function render(items) {
    list.replaceChildren();

    if (items.length === 0) {
        const empty = document.createElement("li");
        empty.textContent = "No products found.";
        list.append(empty);
    } else {
        items.map((name) => {
            const li = document.createElement("li");
            li.textContent = name;
            return li;
        }).forEach((li) => list.append(li));
    }

    count.textContent = `Showing ${items.length} of ${products.length} products`;
}

// "input" fires on every keystroke, so the list updates live with no page reload.
searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    render(products.filter((name) => name.toLowerCase().includes(query)));
});

render(products);
