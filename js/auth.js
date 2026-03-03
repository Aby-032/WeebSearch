
// Sign Up/Log In Modal

const loginView = document.getElementById("loginView");
const signupView = document.getElementById("signupView");

document.getElementById("showSignup").addEventListener("click", function() {
  loginView.style.display = "none";
  signupView.style.display = "block";
});

// SignUp Logic

document.getElementById("signupBtn").addEventListener("click", () => {
  const username = document.getElementById("signupUsername").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById("signupConfirm").value;

  if (!username || !email || !password || !confirmPassword) {
    alert("Please fill in all fields.");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    alert("An account with this email already exists.");
    return;
  }

  const newUser = {
    username,
    email,
    password,
    favorites: []
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  alert("Account created successfully! Please login.");

  signupView.style.display = "none";
  loginView.style.display = "block";
});

// LogIn Logic

document.getElementById("loginBtn").addEventListener("click", () => {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    alert("Please enter your login details.");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(u => u.email === email);

  if (!user) {
    alert("No account found with this email.");
    return;
  }

  if (user.password !== password) {
    alert("Incorrect password.");
    return;
  }

  localStorage.setItem("loggedInUser", email);

  alert("Logged in successfully!");

  const modal = bootstrap.Modal.getInstance(document.getElementById("authModal"));
  modal.hide();
  location.reload();
});


// Favorites Logic
function getCurrentUser() {
  const email = localStorage.getItem("loggedInUser");
  if (!email) return null;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  return users.find(u => u.email === email) || null;
}

function saveUsers(updatedUser) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  users = users.map(u => (u.email === updatedUser.email ? updatedUser : u));
  localStorage.setItem("users", JSON.stringify(users));
}

// Favorite Toggle
function toggleFavorite(anime) {
  let user = getCurrentUser();
  if (!user) return alert("Please log in first.");

  const exists = user.favorites.some(f => f.mal_id === anime.mal_id);

  if (exists) {
    user.favorites = user.favorites.filter(f => f.mal_id !== anime.mal_id);
  } else {
    user.favorites.push(anime);
  }

  saveUsers(user);

  const icon = document.getElementById("favoriteIcon");
  icon.className = exists ? "bi bi-heart fs-4 text-danger" : "bi bi-heart-fill fs-4 text-danger";
}
