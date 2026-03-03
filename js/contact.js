
// EmailJS Integration
(function() {
       emailjs.init("G8ZReaaFLfzbcKF84");
    })();

// COntact Page

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const params = {
        from_name: document.getElementById("contactName").value,
        from_email: document.getElementById("contactEmail").value,
        message: document.getElementById("contactMessage").value
    };

    emailjs.send("service_wbk0wmf", "template_zq0ll0q", params)
        .then(() => {
            const modal = new bootstrap.Modal(document.getElementById("contactSuccessModal"));
            modal.show();
            document.getElementById("contactForm").reset();
        })
        .catch((err) => {
            alert("Failed to send message. Please try again.");
            console.error("EmailJS error:", err);
        });
});
