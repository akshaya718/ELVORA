
const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/authMiddleware");

const {
    getAllSkills,
    addSkill,
    updateSkill,
    deleteSkill
} = require("../controllers/skillController");

// Public: visitors can view skills
router.get("/", getAllSkills);

// Protected: only admins can manage skills
router.post("/", requireAuth, addSkill);
router.put("/:id", requireAuth, updateSkill);
router.delete("/:id", requireAuth, deleteSkill);

module.exports = router;
