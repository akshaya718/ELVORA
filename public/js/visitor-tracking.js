
/* =====================================
   ELVORA PUBLIC VISITOR TRACKING
===================================== */

// Get the current page
let currentPage = window.location.pathname;

// Treat the homepage URL as index.html
if (currentPage === "/") {
    currentPage = "/index.html";
}

// Do not track admin pages
if (!currentPage.startsWith("/admin/")) {

    fetch("/api/analytics/track", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            page: currentPage
        }),

        keepalive: true
    })
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Visit tracking failed.");
        }

        return response.json();
    })
    .then(function (result) {
        console.log("ELVORA visitor tracking:", result.message);
    })
    .catch(function (error) {
        console.error("Visitor tracking error:", error);
    });

}
