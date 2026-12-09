
const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/authMiddleware");

const {
    getAllProjects,
    addProject,
    updateProject,
    deleteProject
} = require("../controllers/projectController");

// Public: visitors can view projects
router.get("/", getAllProjects);

// Protected: only logged-in admins can manage projects
router.post("/", requireAuth, addProject);
router.put("/:id", requireAuth, updateProject);
router.delete("/:id", requireAuth, deleteProject);

module.exports = router;
