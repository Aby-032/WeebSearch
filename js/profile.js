
// For Profile Page

document.addEventListener("DOMContentLoaded", () => {
    
    const loggedInUser = localStorage.getItem("loggedInUser");

    // If no user is present
    if (!loggedInUser) {
        const authModal = new bootstrap.Modal(document.getElementById("authModal"));
        authModal.show();
        return;
    }

    // If user is present
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const currentUser = users.find(u => u.email === loggedInUser);

    if (!currentUser) {
      console.error("Logged-in user not found in users list.");
      return;
    }

    // Fill Profile Data
    document.getElementById("profileUsername").textContent = currentUser.username;
    document.getElementById("profileEmail").textContent = currentUser.email;
    document.getElementById("profileFavorites").textContent = currentUser.favorites ? currentUser.favorites.length : 0;

});