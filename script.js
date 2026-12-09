
let cartCount = 0;

const cartDisplay = document.getElementById("cart-count");
const addButtons = document.querySelectorAll(".add-cart");

addButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    cartCount++;

    cartDisplay.textContent = cartCount;

    button.textContent = "Added ✓";

    setTimeout(function() {
      button.textContent = "Add to cart";
    }, 1000);
  });
});

document.getElementById("cart-button")
  .addEventListener("click", function() {
    alert("You have " + cartCount + " item(s) in your cart!");
  });

document.getElementById("seller-button")
  .addEventListener("click", function() {
    alert("Seller registration is coming soon to MATRIX!");
  });
