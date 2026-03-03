
let animeList = [];      // Full API data (25 anime)
let filteredList = [];   // Data after search/filter
let itemsToShow = 8;     // For Load More feature

const resultsContainer = document.getElementById("discoverResults");
const loadMoreBtn = document.getElementById("loadMoreBtn");

// Fetching Anime from JikanAPI
async function fetchAnime() {
  try {
    const response = await fetch("https://api.jikan.moe/v4/anime");
    const data = await response.json();

    animeList = data.data;        // All 25 anime
    filteredList = [...animeList]; // Start with full list

    renderCards();
  } catch (error) {
    console.error("API Fetch Error:", error);
  }
}

// Cards Section
function renderCards() {
    resultsContainer.innerHTML = ""; // Clear old cards

    const displayList = filteredList.slice(0, itemsToShow);

    displayList.forEach(anime => {
        
        const image = anime.images.jpg.image_url;
        const card = document.createElement("div");

        card.classList.add("col-6", "col-md-4", "col-lg-3");

        card.innerHTML = `
            <div class="discover-card shadow-sm" data-id="${anime.mal_id}">
                <img src="${image}" class="discover-img">
                <div class="discover-info p-2">
                    <h6 class="mb-1 fw-semibold">${anime.title_english || anime.title}</h6>
                    <span class="badge bg-warning">⭐ ${anime.score || "N/A"}</span>
                </div>
            </div>
        `;


        resultsContainer.appendChild(card);

        card.querySelector(".discover-card").addEventListener("click", () => {
            openAnimeModal(anime);
        });
        
    });

    // Hide Load More if all items shown
    if (itemsToShow >= filteredList.length) {
        loadMoreBtn.style.display = "none";
    }
    else {
        loadMoreBtn.style.display = "inline-block";
    }
}

// Load More Button
loadMoreBtn.addEventListener("click", () => {
    itemsToShow += 8;
    renderCards();
});


// Search Bar
const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase();

        filteredList = animeList.filter(anime =>
            anime.title.toLowerCase().includes(query)
        );

        itemsToShow = 8;
        renderCards();
    });
}

// Filter Bar
const filterGenre = document.getElementById("filterGenre");
const filterType  = document.getElementById("filterType");
const filterSort  = document.getElementById("filterSort");
const applyBtn    = document.getElementById("applyFilters");
const clearBtn    = document.getElementById("clearFilters");

// APPLY FILTERS
applyBtn.addEventListener("click", () => {
    filteredList = animeList.filter(anime => {

        // Genre Filter
        const genreMatch = filterGenre.value === "" || anime.genres.some(g => g.name === filterGenre.value);

        // Type Filter
        const typeMatch = filterType.value === "" || anime.type === filterType.value;

        return genreMatch && typeMatch;
    });

    // Sorting
    if (filterSort.value === "rating-desc") {
        filteredList.sort((a, b) => b.score - a.score);
    }
    else if (filterSort.value === "rating-asc") {
        filteredList.sort((a, b) => a.score - b.score);
    }

    itemsToShow = 8;
    renderCards();
});

// CLEAR FILTERS
clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    filterGenre.value = "";
    filterType.value = "";
    filterSort.value = "";

    filteredList = [...animeList];
    itemsToShow = 8;
    renderCards();
});

// Call function
fetchAnime();

// Modals for Cards

function openAnimeModal(anime) {
    const user = getCurrentUser();
    const isFav = user && user.favorites.some(f => f.mal_id === anime.mal_id);

    document.getElementById("modalTitle").textContent = anime.title_english || anime.title;

    document.getElementById("modalImage").src = anime.images.jpg.image_url;

    document.getElementById("modalRating").textContent = anime.score || "N/A";
    document.getElementById("modalType").textContent = anime.type;
    document.getElementById("modalGenres").textContent = anime.genres.map(g => g.name).join(", ");

    document.getElementById("modalEpisodes").textContent = anime.episodes || "Unknown";

    document.getElementById("modalYear").textContent = anime.year || "N/A";
    document.getElementById("modalSynopsis").textContent = anime.synopsis || "No synopsis available.";

    // Update Heart Icon
    const favIcon = document.getElementById("favoriteIcon");
    favIcon.className = isFav ? "bi bi-heart-fill fs-4 text-danger" : "bi bi-heart fs-4 text-danger";

    document.getElementById("favoriteBtn").onclick = () =>
        toggleFavorite(anime);

    // Show modal
    const modal = new bootstrap.Modal(document.getElementById("animeModal"));
    modal.show();
}

