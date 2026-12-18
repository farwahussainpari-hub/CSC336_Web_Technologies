const MIN_QUANTITY = 1;
let quantity = MIN_QUANTITY;

const display = document.getElementById("quantity");
const decreaseButton = document.getElementById("decrease");
const increaseButton = document.getElementById("increase");

function render() {
    display.textContent = quantity;
    // At the minimum, the − button is disabled so the value cannot go lower.
    decreaseButton.disabled = quantity <= MIN_QUANTITY;
}

increaseButton.addEventListener("click", () => {
    quantity += 1;
    render();
});

decreaseButton.addEventListener("click", () => {
    if (quantity > MIN_QUANTITY) {   // guard in the logic as well as the UI
        quantity -= 1;
        render();
    }
});

render();
