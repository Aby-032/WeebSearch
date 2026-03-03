
document.getElementById("showLogin").addEventListener("click", function() {
    loginView.style.display = "block";
    signupView.style.display = "none";
});

// Update Navbar

function updateNavbar() {
  const loggedInUser = localStorage.getItem("loggedInUser");

  const navLogin = document.getElementById("navLogin");
  const navProfile = document.getElementById("navProfile");
  const navLogout = document.getElementById("navLogout");

  if (loggedInUser) {
    navLogin.classList.add("d-none");
    navProfile.classList.remove("d-none");
    navLogout.classList.remove("d-none");
  }
  else {
    navLogin.classList.remove("d-none");
    navProfile.classList.add("d-none");
    navLogout.classList.add("d-none");
  }
}

document.addEventListener("DOMContentLoaded", updateNavbar);

// LogOut Logic
document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("navLogout");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("loggedInUser");
      alert("You have been logged out.");
      location.reload();
    });
  }
});

// Newsletter Subscription

(function() {
    emailjs.init("G8ZReaaFLfzbcKF84");
  })();

document.addEventListener("DOMContentLoaded", () => {
  const newsletterForm = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const successMsg = document.getElementById("newsletterSuccess");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
          e.preventDefault();

          const email = emailInput.value.trim();
          if (!email) return;

          const params = {
            subscriber_email: email,
            date: new Date().toLocaleString()
          };

          const SERVICE_ID = "service_wbk0wmf";
          const TEMPLATE_ID = "template_u2nstdt";

          emailjs.send(SERVICE_ID, TEMPLATE_ID, params)
          .then(() => {
            successMsg.classList.remove("d-none");
            emailInput.value = "";
          })
          .catch(err => {
            console.error("Newsletter EmailJS Error:", err);
            alert("Failed to subscribe. Please try again later.");
          });
      });
    }
});
