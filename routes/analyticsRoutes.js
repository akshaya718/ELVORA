
const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/authMiddleware");

const {
    getDashboardStats,
    trackVisit,
    getPortfolioAnalytics
} = require("../controllers/analyticsController");

// Public visitor tracking
router.post("/track", trackVisit);

// Protected admin dashboard statistics
router.get("/dashboard", requireAuth, getDashboardStats);

// Protected portfolio analytics
router.get("/details", requireAuth, getPortfolioAnalytics);

module.exports = router;
