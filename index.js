 
 // Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinksContainer = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinksContainer.classList.toggle("active");
});

// Active nav item on click
const navItems = document.querySelectorAll(".nav-links li");

navItems.forEach(item => {
  item.addEventListener("click", () => {
    navItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    // Close mobile menu after click
    navLinksContainer.classList.remove("active");
  });
});

// Smooth scroll
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (!targetSection) return;

    const offset = 80;
    const targetPosition =
      targetSection.getBoundingClientRect().top +
      window.pageYOffset -
      offset;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  });
});

// Highlight active link on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

const token = localStorage.getItem("token");
const cartCountEl = document.querySelector(".cart-count");

document.addEventListener("click", async (e) => {
  if (e.target.classList.contains("add-to-cart")) {

    const productId = e.target.dataset.id;

    const res = await fetch(
  "https://edames-gadget-store.onrender.com/api/cart",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          productId
        })
      }
    );

    const data = await res.json();

    alert(data.message);

    updateCartCount();
  }
});
async function updateCartCount() {
  const res = await fetch("https://edames-gadget-store.onrender.com/api/cart");

  const cart = await res.json();

  console.log("Cart response:", cart);

  let count = 0;

  if (Array.isArray(cart)) {
    cart.forEach(item => {
      count += item.quantity;
    });
  }

  if (cartCountEl) {
    cartCountEl.textContent = count;
  }
}

updateCartCount(); 

const productsGrid = document.querySelector("#products-grid");
const accessoriesGrid = document.querySelector("#accessories-grid");
const wearablesGrid = document.querySelector("#wearables-grid");
const androidsGrid = document.querySelector("#androids-grid");
const iphonesGrid = document.querySelector("#iphones-grid");
const tabletsGrid = document.querySelector("#tablets-grid");

async function loadProducts() {
  const res = await fetch("https://edames-gadget-store.onrender.com/api/products");
  const products = await res.json();

  productsGrid.innerHTML = "";
  accessoriesGrid.innerHTML = "";
  wearablesGrid.innerHTML = "";
  androidsGrid.innerHTML = "";
  iphonesGrid.innerHTML = "";
  tabletsGrid.innerHTML = "";

  products.forEach(product => {
    const productCard = `
      <div class="product">
        <div class="product-img">
          <img src="${product.image}" alt="${product.name}">
        </div>

        <h4>${product.name}</h4>

        <p class="price">$${product.price}</p>

        <button class="add-to-cart" data-id="${product._id}">
          Add to Cart
        </button>
      </div>
    `;

    switch (product.category?.toLowerCase()) {
      case "iphone":
        iphonesGrid.innerHTML += productCard;
        break;

      case "android":
        androidsGrid.innerHTML += productCard;
        break;

      case "tablet":
        tabletsGrid.innerHTML += productCard;
        break;

      case "wearable":
        wearablesGrid.innerHTML += productCard;
        break;

      case "accessories":
      case "accessory":
        accessoriesGrid.innerHTML += productCard;
        break;

      default:
        productsGrid.innerHTML += productCard;
    }
  });
}

loadProducts();