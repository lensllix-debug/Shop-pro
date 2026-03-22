let cart = [];

function addToCart() {
  let name = document.getElementById("name").value;
  let link = document.getElementById("link").value;
  let qty = document.getElementById("qty").value;

  if (!name || !link) return alert("Remplis les champs");

  cart.push({ name, link, qty });
  displayCart();
}

function displayCart() {
  let cartDiv = document.getElementById("cart");
  cartDiv.innerHTML = "";

  cart.forEach((item, index) => {
    cartDiv.innerHTML += `
      <div>
        ${item.name} x${item.qty}
        <button onclick="removeItem(${index})">❌</button>
      </div>
    `;
  });
}

function removeItem(index) {
  cart.splice(index, 1);
  displayCart();
}

async function checkout() {
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;

  if (cart.length === 0) return alert("Panier vide");

  await fetch("/order", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ cart, phone, address })
  });

  let msg = "🛒 Nouvelle commande:%0A%0A";

  cart.forEach(i => {
    msg += `📦 ${i.name}%0A`;
    msg += `🔢 x${i.qty}%0A`;
    msg += `🔗 ${i.link}%0A%0A`;
  });

  msg += `📍 Adresse: ${address}`;

  window.open(`https://wa.me/${phone}?text=${msg}`);

  cart = [];
  displayCart();
}