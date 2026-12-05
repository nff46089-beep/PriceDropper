
const form = document.getElementById("discountForm");

const priceInput = document.getElementById("price");
const discountInput = document.getElementById("discount");

const result = document.getElementById("result");
const error = document.getElementById("error");

// Function to calculate discount
function calculateDiscount(price, discount) {

    let discountAmount = (price * discount) / 100;

    let finalPrice = price - discountAmount;

    return {
        discountAmount: discountAmount,
        finalPrice: finalPrice
    };
}

// Function to display result
function showResult(price, discount) {

    let data = calculateDiscount(price, discount);

    document.getElementById("originalPrice").textContent =
        "₹" + price.toFixed(2);

    document.getElementById("discountAmount").textContent =
        "₹" + data.discountAmount.toFixed(2);

    document.getElementById("finalPrice").textContent =
        "₹" + data.finalPrice.toFixed(2);

    document.getElementById("message").textContent =
        "You saved ₹" + data.discountAmount.toFixed(2) + "!";

    result.style.display = "block";
}

// Form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let price = priceInput.value.trim();
    let discount = discountInput.value.trim();

    // Validate empty fields and numeric values
    if (
        price === "" ||
        discount === "" ||
        !Number.isFinite(Number(price)) ||
        !Number.isFinite(Number(discount))
    ) {
        error.textContent = "Please enter valid numbers!";
        result.style.display = "none";
        return;
    }

    price = Number(price);
    discount = Number(discount);

    // Validate price
    if (price <= 0) {
        error.textContent = "Price must be greater than zero!";
        result.style.display = "none";
        return;
    }

    // Validate discount
    if (discount < 0 || discount > 100) {
        error.textContent =
            "Discount must be between 0 and 100!";
        result.style.display = "none";
        return;
    }

    // Clear error and calculate
    error.textContent = "";

    showResult(price, discount);

});

// Clear button functionality
form.addEventListener("reset", function() {

    error.textContent = "";
    result.style.display = "none";

});
