var swiper = new Swiper(".mySwiper", {
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
  loop: true, // optional, makes slides cycle infinitely
});

const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");
const cardList = document.querySelector(".product-list");
const cartlist = document.querySelector(".cart-list");
const cartTotal = document.querySelector(".cart-total");
const cartValue = document.querySelector(".cart-value");
const hamBurger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");
const bars = document.querySelector(".fa-bars");
cartIcon.addEventListener("click", () =>
  cartTab.classList.add("cart-tab-active")
);
closeBtn.addEventListener("click", () =>
  cartTab.classList.remove("cart-tab-active")
);
hamBurger.addEventListener("click", () =>
  mobileMenu.classList.toggle("mobile-menu-active")
);
hamBurger.addEventListener("click", () => bars.classList.toggle("fa-xmark"));
let productlist = [];
let cartproduct = [];

const updateTotals = () => {
  let totalPrice = 0;
  let totalQuantity = 0;
  const cartItems = document.querySelectorAll(".item");
  const cartTotal = document.querySelector(".cart-total");

  cartItems.forEach((item) => {
    const quantity = parseInt(
      item.querySelector(".quantity-value").textContent
    );
    const priceText = item
      .querySelector(".item-total")
      .textContent.replace("$", "");
    const price = parseFloat(priceText);

    totalPrice += price;
    totalQuantity += quantity;
  });

  // Update total in UI
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
  cartValue.textContent = totalQuantity;
};

const showcards = () => {
  cardList.innerHTML = "";
  productlist.forEach((product) => {
    const ordercart = document.createElement("div");
    ordercart.classList.add("order-card");
    ordercart.innerHTML = `
<div class="card-image"> 
              <img src="${product.images}" /> 
              </div> 
    <h4>${product.name}</h4> 
    <h4 class="price">${product.price}</h4> 
    <a href="#" class="btn card-btn">Add To Cart</a>`;
    cardList.appendChild(ordercart);

    const cardBtn = ordercart.querySelector(".card-btn");
    cardBtn.addEventListener("click", (e) => {
      e.preventDefault();
      addtocart(product);
    });
  });
};
const addtocart = (product) => {
  const ExistingProduct = cartproduct.find((item) => item.id === product.id);
  if (ExistingProduct) {
    alert("product is already in your cart");
    return;
  }
  cartproduct.push(product);
  let quantity = 1;
  let price = parseFloat(product.price.replace("$", ""));
  const cartitem = document.createElement("div");
  cartitem.classList.add("item");
  cartitem.innerHTML = `
  <div class="image-image">
                  <img src="${product.images}" />
                </div>
                <div class="detail">
                  <h4>${product.name}</h4>
                  <h4 class="item-total">${product.price}</h4>
                </div>
                <div class="flex">
                  <a href="#" class="quantity-btn minus">
                    <i class="fa-solid fa-minus"></i>
                  </a>
                  <h4 class="quantity-value ">${quantity}</h4>
                  <a href="#" class="quantity-btn plus">
                    <i class="fa-solid fa-plus"></i>
                  </a>
                </div>`;

  cartlist.appendChild(cartitem);
  updateTotals();
  const QuantityValue = cartitem.querySelector(".quantity-value");
  const PlusBtn = cartitem.querySelector(".plus");
  const itemTotal = cartitem.querySelector(".item-total");
  const minusBtn = cartitem.querySelector(".minus");
  PlusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    quantity++;
    QuantityValue.textContent = quantity;
    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
    updateTotals();
  });
  minusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      QuantityValue.textContent = quantity;
      itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
      updateTotals();
    } else {
      cartitem.classList.add("slide-out");
      setTimeout(() => {
        cartitem.remove();
        cartproduct = cartproduct.filter((item) => item.id !== product.id);
        updateTotals();
      }, 300);
    }
  });
};
const initapp = () => {
  fetch("products.json")
    .then((Response) => Response.json())
    .then((data) => {
      productlist = data;
      console.log(productlist);
      showcards();
    });
};

initapp();
