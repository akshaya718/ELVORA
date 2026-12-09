
// =====================================
// ELVORA PUBLIC CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");
const contactMessage = document.getElementById("contactMessage");
const contactSubmitButton = document.getElementById("contactSubmitButton");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    contactMessage.textContent = "";
    contactMessage.style.color = "#c0392b";

    if (
        !formData.name ||
        !formData.email ||
        !formData.message
    ) {
        contactMessage.textContent =
            "Please complete all required fields.";
        return;
    }

    contactSubmitButton.disabled = true;
    contactSubmitButton.textContent = "Sending...";

    try {
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (response.ok && result.success) {
            contactMessage.style.color = "#27834a";
            contactMessage.textContent =
                "Your message has been sent successfully!";

            contactForm.reset();
        } else {
            contactMessage.textContent =
                result.message || "Unable to send your message.";
        }

    } catch (error) {
        console.error("Contact form error:", error);

        contactMessage.textContent =
            "Unable to connect to the server. Please try again.";
    } finally {
        contactSubmitButton.disabled = false;
        contactSubmitButton.textContent = "Send Message";
    }
});
