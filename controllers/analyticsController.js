
const db = require("../database/db");

// =====================================
// ADMIN DASHBOARD STATISTICS
// =====================================

const getDashboardStats = async (req, res) => {
    try {
        const projectResult = await db.query(
            "SELECT COUNT(*) AS total FROM projects"
        );

        const skillResult = await db.query(
            "SELECT COUNT(*) AS total FROM skills"
        );

        const certificateResult = await db.query(
            "SELECT COUNT(*) AS total FROM certificates"
        );

        const messageResult = await db.query(
            "SELECT COUNT(*) AS total FROM contact_messages"
        );

        return res.status(200).json({
            success: true,
            statistics: {
                projects: Number(projectResult.rows[0].total),
                skills: Number(skillResult.rows[0].total),
                certificates: Number(certificateResult.rows[0].total),
                messages: Number(messageResult.rows[0].total)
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

const trackVisit = async (req, res) => {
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
        await db.query(`
            INSERT INTO visitor_analytics (page)
            VALUES ($1)
        `, [page]);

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

const getPortfolioAnalytics = async (req, res) => {
    try {
        const totalVisitsResult = await db.query(`
            SELECT COUNT(*) AS total
            FROM visitor_analytics
        `);

        const pagesTrackedResult = await db.query(`
            SELECT COUNT(DISTINCT page) AS total
            FROM visitor_analytics
        `);

        const popularPagesResult = await db.query(`
            SELECT page, COUNT(*) AS visits
            FROM visitor_analytics
            GROUP BY page
            ORDER BY visits DESC
        `);

        const dailyVisitsResult = await db.query(`
            SELECT
                TO_CHAR(DATE(visited_at), 'YYYY-MM-DD') AS date,
                COUNT(*) AS visits
            FROM visitor_analytics
            WHERE visited_at >= CURRENT_TIMESTAMP - INTERVAL '6 days'
            GROUP BY DATE(visited_at)
            ORDER BY DATE(visited_at) ASC
        `);

        const recentActivityResult = await db.query(`
            SELECT page, visited_at
            FROM visitor_analytics
            ORDER BY visited_at DESC
            LIMIT 15
        `);

        const popularPages = popularPagesResult.rows;

        return res.status(200).json({
            success: true,
            totalVisits: Number(totalVisitsResult.rows[0].total),
            pagesTracked: Number(pagesTrackedResult.rows[0].total),
            mostVisitedPage: popularPages.length > 0
                ? popularPages[0].page
                : "-",
            popularPages,
            dailyVisits: dailyVisitsResult.rows,
            recentActivity: recentActivityResult.rows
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
