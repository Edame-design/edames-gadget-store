const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.querySelector(".cart-count");

async function loadCart() {
  try {
   const res = await fetch("https://edames-gadget-store.onrender.com/api/cart");
    const items = await res.json();

    cartItemsContainer.innerHTML = "";

    let total = 0;
    let count = 0;

    items.forEach(item => {
      const product = item.productId;

      total += product.price * item.quantity;
      count += item.quantity;

      cartItemsContainer.innerHTML += `
  <div class="cart-item">

    <img
      src="https://edames-gadget-store.onrender.com/${product.image}"
      alt="${product.name}"
      class="cart-image"
    >

    <div class="cart-details">
      <h3>${product.name}</h3>

      <p>Price: $${product.price}</p>

      <p>Quantity: ${item.quantity}</p>

      <button onclick="removeItem('${item._id}')">
        Remove
      </button>
    </div>

    <hr>
  </div>
`;
    });

    cartTotal.textContent = total;
    cartCount.textContent = count;

  } catch (err) {
    console.error(err);
  }
}

async function removeItem(id) {
  try {
    await fetch(`https://edames-gadget-store.onrender.com/api/cart/${id}`, {
      method: "DELETE"
    });

    loadCart();

  } catch (err) {
    console.error(err);
  }
}

document.querySelector(".checkout-btn")
.addEventListener("click", () => {
  alert("Order placed successfully!");
});

loadCart();

document.querySelector(".checkout-btn")
.addEventListener("click", function () {

  this.textContent = "Processing...";

  setTimeout(() => {
    this.textContent = "✓ Order Placed";
    this.style.background = "green";
  }, 1500);

});