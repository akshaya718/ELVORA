
const express = require("express");

const router = express.Router();

const {
    loginAdmin,
    logoutAdmin,
    checkAdmin
} = require("../controllers/authController");

// Admin login
router.post("/login", loginAdmin);

// Admin logout
router.post("/logout", logoutAdmin);

// Check admin authentication
router.get("/check", checkAdmin);

module.exports = router;
