
const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/authMiddleware");

const {
    submitContactMessage,
    getAllMessages,
    markMessageAsRead,
    deleteMessage
} = require("../controllers/contactController");

// Public route: visitors can submit contact messages
router.post("/", submitContactMessage);

// Protected admin routes
router.get("/", requireAuth, getAllMessages);

router.patch("/:id/read", requireAuth, markMessageAsRead);

router.delete("/:id", requireAuth, deleteMessage);

module.exports = router;
