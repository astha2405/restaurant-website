let cart = [];
let total = 0;

fetch("/menu")
    .then(res => res.json())
    .then(data => {
        const menu = document.getElementById("menu");

        data.forEach(item => {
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
        cart.map(i => i.name + " - ₹" + i.price).join("<br>");

    document.getElementById("total").innerText = total;
}

