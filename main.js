function calculateTotalPrice(price, taxPercent) {
    return price + (price * taxPercent / 100);
}

document.getElementById("calculateBtn").addEventListener("click", () => {
    const price = parseFloat(document.getElementById("priceInput").value);
    const tax = parseFloat(document.getElementById("taxInput").value);
    const output = document.getElementById("totalPrice");

    if (isNaN(price) || price < 0) {
        output.style.color = "red";
        output.textContent = "Please enter a valid price.";
        return;
    }

    if (isNaN(tax) || tax < 0) {
        output.style.color = "red";
        output.textContent = "Please enter a valid tax percentage.";
        return;
    }

    const total = calculateTotalPrice(price, tax);
    output.style.color = "black";
    output.textContent = `Total Price (including ${tax}% tax): $${total.toFixed(2)}`;
});

