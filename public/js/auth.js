
// =====================================
// ELVORA ADMIN AUTHENTICATION
// =====================================

// Get HTML elements
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginMessage = document.getElementById("loginMessage");
const loginButton = document.getElementById("loginButton");
const togglePassword = document.getElementById("togglePassword");

// Show or hide password
togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }

});

// Admin login form submission
loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    loginMessage.textContent = "";

    loginButton.disabled = true;
    loginButton.textContent = "Signing In...";

    try {

        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const result = await response.json();

        if (response.ok && result.success) {

            loginMessage.style.color = "#27834a";
            loginMessage.textContent = "Login successful! Redirecting...";

            loginButton.textContent = "Login Successful";

            // Redirect to admin dashboard
            window.location.assign("/admin/dashboard.html");

            return;

        } else {

            loginMessage.style.color = "#c0392b";
            loginMessage.textContent =
                result.message || "Invalid username or password.";

        }

    } catch (error) {

        loginMessage.style.color = "#c0392b";
        loginMessage.textContent =
            "Unable to connect to the server. Please try again.";

        console.error("Login error:", error);

    }

    loginButton.disabled = false;
    loginButton.textContent = "Sign In";

});
