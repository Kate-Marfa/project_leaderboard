const playerContainer = document.querySelector(".players-container");

function renderPlayers(players) {
    playerContainer.innerHTML = ''
    players
      .sort((a, b) => b.score - a.score)
      .forEach((item, index) => {
        const player = document.createElement("div");
        player.classList.add("player");
        playerContainer.appendChild(player);

        const fullName = document.createElement("p");
        fullName.classList.add("fullName");
        fullName.textContent = `${item.firstName} ${item.lastName}`;
        player.appendChild(fullName);

        const country = document.createElement("p");
        country.classList.add("country");
        country.textContent = `${item.country}`;
        player.appendChild(country);

        const score = document.createElement("p");
        score.classList.add("score");
        score.textContent = `${item.score}`;
        player.appendChild(score);

        const divBtn = document.createElement("div");
        divBtn.classList.add("divBtn");
        player.appendChild(divBtn);

        const btnTrash = document.createElement("button");
        btnTrash.classList.add("btnTrash");
        btnTrash.innerHTML = `<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
            <path fill="currentColor" d="M4 10v20c0 1.1 0.9 2 2 2h18c1.1 0 2-0.9 2-2v-20h-22zM10 28h-2v-14h2v14zM14 28h-2v-14h2v14zM18 28h-2v-14h2v14zM22 28h-2v-14h2v14z"></path>
            <path fill="currentColor" d="M26.5 4h-6.5v-2.5c0-0.825-0.675-1.5-1.5-1.5h-7c-0.825 0-1.5 0.675-1.5 1.5v2.5h-6.5c-0.825 0-1.5 0.675-1.5 1.5v2.5h26v-2.5c0-0.825-0.675-1.5-1.5-1.5zM18 4h-6v-1.975h6v1.975z"></path>
            </svg>`;
        divBtn.appendChild(btnTrash);

        const btnIncrease = document.createElement("button");
        btnIncrease.classList.add("btnIncrease");
        btnIncrease.textContent = "+5";
        divBtn.appendChild(btnIncrease);

        const btnDecrease = document.createElement("button");
        btnDecrease.classList.add("btnDecrease");
        btnDecrease.textContent = "-5";
        divBtn.appendChild(btnDecrease);

        btnTrash.addEventListener("click", () => {
          players.splice(index, 1);
          renderPlayers(players);
        });

        btnIncrease.addEventListener("click", () => {
          players[index].score += 5;
          renderPlayers(players);
        });

        btnDecrease.addEventListener("click", () => {
          players[index].score -= 5;
          renderPlayers(players);
        });
      });
}
