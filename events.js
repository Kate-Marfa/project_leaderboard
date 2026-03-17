const btnAddPlayer = document.querySelector(".add-player-button");
const inputFirstName = document.querySelector(".first-name-input");
const inputLastName = document.querySelector(".last-name-input");
const inputCountry = document.querySelector(".country-input");
const inputPlayerScore = document.querySelector(".score-input");
const alertContainer = document.querySelector(".alert-container");

function addPlayer() {
  let alert = document.querySelector(".alert");
  if (!alert) {
    alert = document.createElement("p");
    alert.classList.add("alert");
    alert.classList.add("hide");
    alertContainer.appendChild(alert);
  }

  if (
    inputFirstName.value === "" ||
    inputLastName.value === "" ||
    inputCountry.value === "" ||
    inputPlayerScore.value === ""
  ) {
    alert.textContent = "All fields are required";
    alert.classList.remove("hide");
    return;
  }

  alert.classList.add("hide");

  players.push({
    firstName: inputFirstName.value,
    lastName: inputLastName.value,
    country: inputCountry.value,
    score: Number(inputPlayerScore.value),
  });
  inputFirstName.value = "";
  inputLastName.value = "";
  inputCountry.value = "";
  inputPlayerScore.value = "";

  renderPlayers(players);
}
