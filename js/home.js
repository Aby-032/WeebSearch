
// Fetching Trending Section

document.addEventListener("DOMContentLoaded", () => {
    fetchTrendingAnime();
});

async function fetchTrendingAnime() {
    try {
        const response = await fetch("https://api.jikan.moe/v4/top/anime");
        const data = await response.json();

        const trending = data.data.slice(0, 4);

        renderTrending(trending);

    } catch (error) {
        console.error("Error fetching trending anime:", error);
    }
}


// Create cards
function renderTrending(animeList) {
    const container = document.getElementById("trendingContainer");
    container.innerHTML = "";

    animeList.forEach(anime => {
        const englishTitle = anime.title_english || anime.title;
        const rating = anime.score || "N/A";
        const image = anime.images.jpg.image_url;

        const card = document.createElement("div");
        card.classList.add("col-6", "col-md-3");

        card.innerHTML = `
            <div class="trending-card shadow-sm" data-id="${anime.mal_id}">
                <img src="${image}" class="trending-img" alt="${englishTitle}">
                <div class="trending-info p-2">
                    <h6 class="fw-semibold mb-1">${englishTitle}</h6>
                    <span class="badge bg-white text-dark fw-semibold">⭐ ${rating}</span>
                </div>
            </div>
        `;

        container.appendChild(card);

        card.querySelector(".trending-card").addEventListener("click", () => {
            openAnimeModal(anime);
        });

    });
    
}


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

