
const db = require("../database/db");

// =====================================
// ADMIN DASHBOARD STATISTICS
// =====================================

const getDashboardStats = (req, res) => {
    try {
        const projectCount = db.prepare(
            "SELECT COUNT(*) AS total FROM projects"
        ).get().total;

        const skillCount = db.prepare(
            "SELECT COUNT(*) AS total FROM skills"
        ).get().total;

        const certificateCount = db.prepare(
            "SELECT COUNT(*) AS total FROM certificates"
        ).get().total;

        const messageCount = db.prepare(
            "SELECT COUNT(*) AS total FROM contact_messages"
        ).get().total;

        return res.status(200).json({
            success: true,
            statistics: {
                projects: projectCount,
                skills: skillCount,
                certificates: certificateCount,
                messages: messageCount
            }
        });

    } catch (error) {
        console.error("Dashboard statistics error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load dashboard statistics."
        });
    }
};

// =====================================
// TRACK PORTFOLIO VISITS (PUBLIC)
// =====================================

const trackVisit = (req, res) => {
    try {
        const page = req.body.page;

        if (
            typeof page !== "string" ||
            page.length > 100 ||
            !/^\/[a-zA-Z0-9/_-]*\.html$/.test(page)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid page."
            });
        }

        // Store anonymous page visits without collecting IP addresses.
        db.prepare(`
            INSERT INTO visitor_analytics (page)
            VALUES (?)
        `).run(page);

        return res.status(201).json({
            success: true,
            message: "Visit recorded."
        });

    } catch (error) {
        console.error("Track visit error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to record visit."
        });
    }
};

// =====================================
// GET PORTFOLIO ANALYTICS (ADMIN)
// =====================================

const getPortfolioAnalytics = (req, res) => {
    try {
        const totalVisits = db.prepare(`
            SELECT COUNT(*) AS total
            FROM visitor_analytics
        `).get().total;

        const pagesTracked = db.prepare(`
            SELECT COUNT(DISTINCT page) AS total
            FROM visitor_analytics
        `).get().total;

        const popularPages = db.prepare(`
            SELECT page, COUNT(*) AS visits
            FROM visitor_analytics
            GROUP BY page
            ORDER BY visits DESC
        `).all();

        const dailyVisits = db.prepare(`
            SELECT
                DATE(visited_at) AS date,
                COUNT(*) AS visits
            FROM visitor_analytics
            WHERE visited_at >= datetime('now', '-6 days')
            GROUP BY DATE(visited_at)
            ORDER BY date ASC
        `).all();

        const recentActivity = db.prepare(`
            SELECT page, visited_at
            FROM visitor_analytics
            ORDER BY visited_at DESC
            LIMIT 15
        `).all();

        return res.status(200).json({
            success: true,
            totalVisits,
            pagesTracked,
            mostVisitedPage: popularPages.length > 0
                ? popularPages[0].page
                : "-",
            popularPages,
            dailyVisits,
            recentActivity
        });

    } catch (error) {
        console.error("Portfolio analytics error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load portfolio analytics."
        });
    }
};

// =====================================
// EXPORT FUNCTIONS
// =====================================

module.exports = {
    getDashboardStats,
    trackVisit,
    getPortfolioAnalytics
};
