let cart = [];
let total = 0;

// Static menu data (GitHub Pages compatible)
const menuData = [
  {
    name: "Chicken Biryani",
    price: 180,
    image: "images/biryani.jpg"
  },
  {
    name: "Masala Dosa",
    price: 120,
    image: "images/dosa.JPG"
  },
  {
    name: "Paneer Butter Masala",
    price: 160,
    image: "images/paneer.jpg"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const menu = document.getElementById("menu");

  menuData.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${item.image}">
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
      <button>Add to Cart</button>
    `;

    card.querySelector("button").onclick = () => addToCart(item);
    menu.appendChild(card);
  });
});

function addToCart(item) {
  cart.push(item);
  total += item.price;

  document.getElementById("cart").innerHTML =
    cart.map(i => `${i.name} - ₹${i.price}`).join("<br>");

  document.getElementById("total").innerText = total;
}
