const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (firstName && lastName && email && message) {
        alert("Form submitted successfully!");
        form.reset();
    } else {
        alert("Form submission failed");
    }
});