
document.addEventListener("DOMContentLoaded", loadFavorites);

function loadFavorites() {
    
    const user = getCurrentUser();
    if (!user) {
        alert("Please login to view your favorites!");
        window.location.href = "index.html";
    }

    const container = document.getElementById("favoritesContainer");
    const emptyMsg = document.getElementById("emptyMessage");

    document.getElementById("favoritesContainer").innerHTML = "";

    if (user.favorites.length === 0) {
        emptyMsg.classList.remove("d-none");
        return;
    }

    user.favorites.forEach(anime => {
        const card = document.createElement("div");
        card.classList.add("col-6", "col-md-3");

        card.innerHTML = `
            <div class="fav-card shadow-sm p-3 rounded">
                <div class="row">
                    <div class="col-4">
                        <img src="${anime.images.jpg.image_url}" class="img-fluid rounded">
                    </div>

                    <div class="col-8">
                        <h5 class="fav-title">${anime.title_english || anime.title}</h5>
                        <p class="mb-1"><strong>Rating:</strong> ${anime.score || "N/A"}</p>
                        <p><strong>Type:</strong> ${anime.type}</p>

                        <button class="btn btn-sm btn-danger mt-2 removeFavBtn">
                            <i class="bi bi-trash"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Remove button logic
        card.querySelector(".removeFavBtn").onclick = () => {
            user.favorites = user.favorites.filter(f => f.mal_id !== anime.mal_id);
            saveUsers(user);
            loadFavorites();
            location.reload();
        };

        container.appendChild(card);
    });
}
