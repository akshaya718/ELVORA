
// =====================================
// ELVORA ADMIN DASHBOARD
// =====================================

const adminName = document.getElementById("adminName");
const logoutButton = document.getElementById("logoutButton");

// Check admin login
async function checkAdminLogin() {

    try {

        const response = await fetch("/api/auth/check", {
            credentials: "same-origin"
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            window.location.href = "/admin/login.html";
            return false;
        }

        adminName.textContent = result.admin.username;

        return true;

    } catch (error) {

        console.error("Login check failed:", error);

        window.location.href = "/admin/login.html";

        return false;

    }

}

// Load dashboard statistics
async function loadDashboardStats() {

    try {

        const response = await fetch("/api/analytics/dashboard", {
            credentials: "same-origin"
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Statistics could not be loaded.");
        }

        document.getElementById("projectCount").textContent =
            result.statistics.projects;

        document.getElementById("skillCount").textContent =
            result.statistics.skills;

        document.getElementById("certificateCount").textContent =
            result.statistics.certificates;

        document.getElementById("messageCount").textContent =
            result.statistics.messages;

    } catch (error) {

        console.error("Statistics loading error:", error);

        document.getElementById("projectCount").textContent = "!";
        document.getElementById("skillCount").textContent = "!";
        document.getElementById("certificateCount").textContent = "!";
        document.getElementById("messageCount").textContent = "!";

    }

}

// Admin logout
logoutButton.addEventListener("click", async function () {

    const confirmLogout = confirm("Are you sure you want to log out?");

    if (!confirmLogout) {
        return;
    }

    try {

        const response = await fetch("/api/auth/logout", {
            method: "POST",
            credentials: "same-origin"
        });

        const result = await response.json();

        if (response.ok && result.success) {

            window.location.href = "/admin/login.html";

        } else {

            alert("Unable to logout. Please try again.");

        }

    } catch (error) {

        console.error("Logout error:", error);

        alert("Server connection failed.");

    }

});

// Start dashboard
async function initializeDashboard() {

    const isAuthenticated = await checkAdminLogin();

    if (isAuthenticated) {
        await loadDashboardStats();
    }

}

initializeDashboard();
