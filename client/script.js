const items = [
  { name: "Lab coat", price: "Rent: ₹50 per week", offers: ["rent"], image: "images/labcoat.jpg" },
  { name: "Drafter", price: "Buy: ₹200 | Rent: ₹30 per week", offers: ["buy", "rent"] },
];

const list = document.querySelector(".card-list");

items.forEach(function (item, number) {
  
  const card = document.createElement("div");
  card.className = "card";

  
  card.innerHTML = `
    ${item.image ? `<img src="${item.image}" alt="${item.name}">` : ""}
    <h3>${item.name}</h3>
    <p>${item.price}</p>
    ${item.offers.map(function (offer) {
      return `<label><input type="radio" name="item${number}" value="${offer}"> ${offer}</label>`;
    }).join(" ")}
    <br>
    <button type="button">Request</button>
    <p></p>
  `;

  
  card.querySelector("button").addEventListener("click", function () {
    const choice = card.querySelector("input:checked");
    card.querySelector("p:last-child").textContent = choice
      ? "Your request to " + choice.value + " has been sent!"
      : "Please choose an option first.";
  });

  
  list.appendChild(card);
});