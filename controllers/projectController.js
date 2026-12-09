const db = require("../database/db");

// =====================================
// GET ALL PROJECTS
// =====================================

const getAllProjects = async (req, res) => {
    try {
        const result = await db.query(
            "SELECT * FROM projects ORDER BY created_at DESC"
        );

        return res.status(200).json({
            success: true,
            projects: result.rows
        });

    } catch (error) {
        console.error("Get projects error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch projects."
        });
    }
};

// =====================================
// ADD NEW PROJECT
// =====================================

const addProject = async (req, res) => {
    try {
        const {
            title,
            description,
            technologies,
            image,
            github_url,
            live_url,
            category,
            featured
        } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: "Project title and description are required."
            });
        }

        const result = await db.query(`
            INSERT INTO projects
            (title, description, technologies, image,
             github_url, live_url, category, featured)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING id
        `, [
            title.trim(),
            description.trim(),
            technologies || "",
            image || "",
            github_url || "",
            live_url || "",
            category || "Other",
            featured ? 1 : 0
        ]);

        return res.status(201).json({
            success: true,
            message: "Project added successfully.",
            projectId: result.rows[0].id
        });

    } catch (error) {
        console.error("Add project error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to add project."
        });
    }
};

// =====================================
// UPDATE PROJECT
// =====================================

const updateProject = async (req, res) => {
    try {
        const projectId = Number(req.params.id);

        if (!Number.isSafeInteger(projectId) || projectId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID."
            });
        }

        const {
            title,
            description,
            technologies,
            image,
            github_url,
            live_url,
            category,
            featured
        } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: "Project title and description are required."
            });
        }

        const result = await db.query(`
            UPDATE projects
            SET title = $1,
                description = $2,
                technologies = $3,
                image = $4,
                github_url = $5,
                live_url = $6,
                category = $7,
                featured = $8
            WHERE id = $9
            RETURNING id
        `, [
            title.trim(),
            description.trim(),
            technologies || "",
            image || "",
            github_url || "",
            live_url || "",
            category || "Other",
            featured ? 1 : 0,
            projectId
        ]);

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Project not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project updated successfully."
        });

    } catch (error) {
        console.error("Update project error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update project."
        });
    }
};

// =====================================
// DELETE PROJECT
// =====================================

const deleteProject = async (req, res) => {
    try {
        const projectId = Number(req.params.id);

        if (!Number.isSafeInteger(projectId) || projectId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID."
            });
        }

        const result = await db.query(
            "DELETE FROM projects WHERE id = $1 RETURNING id",
            [projectId]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Project not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project deleted successfully."
        });

    } catch (error) {
        console.error("Delete project error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete project."
        });
    }
};

// =====================================
// EXPORT FUNCTIONS
// =====================================

module.exports = {
    getAllProjects,
    addProject,
    updateProject,
    deleteProject
};