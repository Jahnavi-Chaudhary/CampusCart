const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {
  const button = card.querySelector(".request-btn");
  const message = card.querySelector(".message");

  button.addEventListener("click", function () {
    const choice = card.querySelector('input[type="radio"]:checked');

    if (choice) {
      message.textContent = "Your request to " + choice.value + " has been sent!";
    } else {
      message.textContent = "Please choose an option first.";
    }
  });
});