
/* =====================================
   ELVORA PORTFOLIO ANALYTICS
===================================== */

let pageVisitsChart = null;
let dailyVisitsChart = null;

// =====================================
// CHECK ADMIN LOGIN
// =====================================

async function checkAnalyticsLogin() {
    try {
        const response = await fetch("/api/auth/check", {
            credentials: "same-origin"
        });

        if (!response.ok) {
            window.location.href = "/admin/login.html";
            return false;
        }

        return true;

    } catch (error) {
        console.error("Login check error:", error);
        return false;
    }
}

// =====================================
// LOAD ANALYTICS DATA
// =====================================

async function loadAnalytics() {
    try {
        const response = await fetch("/api/analytics/details", {
            credentials: "same-origin"
        });

        if (response.status === 401) {
            window.location.href = "/admin/login.html";
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Unable to load analytics.");
        }

        displayStatistics(result);
        displayPopularPages(result.popularPages || []);
        displayRecentActivity(result.recentActivity || []);
        createCharts(result);

    } catch (error) {
        console.error("Analytics error:", error);

        document.getElementById("popularPages").textContent =
            "Unable to load analytics data.";
    }
}

// =====================================
// DISPLAY STATISTICS
// =====================================

function displayStatistics(data) {
    document.getElementById("totalVisits").textContent =
        data.totalVisits;

    document.getElementById("pagesTracked").textContent =
        data.pagesTracked;

    document.getElementById("mostVisitedPage").textContent =
        data.mostVisitedPage || "-";
}

// =====================================
// DISPLAY POPULAR PAGES
// =====================================

function displayPopularPages(pages) {
    const container = document.getElementById("popularPages");
    container.replaceChildren();

    if (pages.length === 0) {
        const empty = document.createElement("p");
        empty.className = "analytics-empty";
        empty.textContent = "No visitor data available yet.";
        container.appendChild(empty);
        return;
    }

    pages.forEach(function (page) {
        const item = document.createElement("div");
        item.className = "popular-page-item";

        const pageName = document.createElement("span");
        pageName.textContent = page.page;

        const visits = document.createElement("span");
        visits.textContent = page.visits + " visits";

        item.append(pageName, visits);
        container.appendChild(item);
    });
}

// =====================================
// DISPLAY RECENT ACTIVITY
// =====================================

function displayRecentActivity(activities) {
    const tbody = document.getElementById("recentActivity");
    tbody.replaceChildren();

    if (activities.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 3;
        cell.textContent = "No recent activity available.";

        row.appendChild(cell);
        tbody.appendChild(row);
        return;
    }

    activities.forEach(function (activity) {
        const row = document.createElement("tr");

        const pageCell = document.createElement("td");
        pageCell.textContent = activity.page;

        const visitorCell = document.createElement("td");
        visitorCell.textContent = "Anonymous";

        const dateCell = document.createElement("td");

        const date = new Date(
            activity.visited_at.replace(" ", "T") + "Z"
        );

        dateCell.textContent = Number.isNaN(date.getTime())
            ? activity.visited_at
            : date.toLocaleString();

        row.append(pageCell, visitorCell, dateCell);
        tbody.appendChild(row);
    });
}

// =====================================
// CREATE CHARTS
// =====================================

function createCharts(data) {
    if (typeof Chart === "undefined") {
        console.error("Chart.js could not be loaded.");
        return;
    }

    const pageLabels = data.popularPages.map(
        item => item.page
    );

    const pageCounts = data.popularPages.map(
        item => item.visits
    );

    const dailyLabels = data.dailyVisits.map(
        item => item.date
    );

    const dailyCounts = data.dailyVisits.map(
        item => item.visits
    );

    // Destroy old charts before refreshing
    if (pageVisitsChart) {
        pageVisitsChart.destroy();
    }

    if (dailyVisitsChart) {
        dailyVisitsChart.destroy();
    }

    // Page Visits Chart
    const pageCanvas = document.getElementById("pageVisitsChart");

    pageVisitsChart = new Chart(pageCanvas, {
        type: "bar",

        data: {
            labels: pageLabels,

            datasets: [{
                label: "Page Visits",
                data: pageCounts,
                backgroundColor: "#292929",
                borderRadius: 6
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });

    // Daily Visits Chart
    const dailyCanvas = document.getElementById("dailyVisitsChart");

    dailyVisitsChart = new Chart(dailyCanvas, {
        type: "line",

        data: {
            labels: dailyLabels,

            datasets: [{
                label: "Daily Visits",
                data: dailyCounts,
                borderColor: "#292929",
                backgroundColor: "rgba(41, 41, 41, 0.10)",
                fill: true,
                tension: 0.35
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true,

            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

// =====================================
// INITIALIZE ANALYTICS PAGE
// =====================================

async function initializeAnalytics() {
    const loggedIn = await checkAnalyticsLogin();

    if (loggedIn) {
        loadAnalytics();
    }
}

initializeAnalytics();
