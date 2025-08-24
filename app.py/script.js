
const API_KEY = "52750fba39eb4849949c10cf33f16f36";   //  Replace with your RAWG API key
const BASE_URL = "https://api.rawg.io/api/games";

let currentPage = 1;
let currentQuery = "";

// Fetch games:
async function fetchGames(searchQuery = "", page = 1) {
  try {
    const url = `${BASE_URL}?key=${API_KEY}&search=${searchQuery}&page=${page}&page_size=10`;
    console.log("Fetching:", url);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    displayGames(data.results);

    // Update pagination number
    document.getElementById("pageNumber").textContent = page;

  } catch (error) {
    console.error("Error fetching games:", error);
    document.getElementById("games").innerHTML = "<p>Failed to load games.</p>";
  }
}

// Display games in the DOM
function displayGames(games) {
  const gamesContainer = document.getElementById("games");
  gamesContainer.innerHTML = "";

  if (!games || games.length === 0) {
    gamesContainer.innerHTML = "<p>No games found.</p>";
    return;
  }

  games.forEach(game => {
    const gameCard = document.createElement("div");
    gameCard.className = "game-card";
    gameCard.innerHTML = `
      <img src="${game.background_image || ''}" alt="${game.name}">
      <div class="game-title">${game.name}</div>
      <div class="game-release">Released: ${game.released || "N/A"}</div>
    `;
    gamesContainer.appendChild(gameCard);
  });
}

// Search button click
document.getElementById("searchBtn").addEventListener("click", () => {
  const query = document.querySelector(".search-container input").value.trim();
  currentQuery = query;
  currentPage = 1;
  fetchGames(currentQuery, currentPage);
});

// Pagination
document.getElementById("nextBtn").addEventListener("click", () => {
  currentPage++;
  fetchGames(currentQuery, currentPage);
});

document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    fetchGames(currentQuery, currentPage);
  }
});

// Load games on first page load
fetchGames();
