
const db = require("../database/db");

// =====================================
// GET ALL PROJECTS
// =====================================

const getAllProjects = (req, res) => {

    try {

        const projects = db.prepare(
            "SELECT * FROM projects ORDER BY created_at DESC"
        ).all();

        return res.status(200).json({
            success: true,
            projects: projects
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

const addProject = (req, res) => {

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

        const result = db.prepare(`
            INSERT INTO projects
            (title, description, technologies, image,
             github_url, live_url, category, featured)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            title.trim(),
            description.trim(),
            technologies || "",
            image || "",
            github_url || "",
            live_url || "",
            category || "Other",
            featured ? 1 : 0
        );

        return res.status(201).json({
            success: true,
            message: "Project added successfully.",
            projectId: result.lastInsertRowid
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

const updateProject = (req, res) => {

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

        const result = db.prepare(`
            UPDATE projects
            SET title = ?,
                description = ?,
                technologies = ?,
                image = ?,
                github_url = ?,
                live_url = ?,
                category = ?,
                featured = ?
            WHERE id = ?
        `).run(
            title.trim(),
            description.trim(),
            technologies || "",
            image || "",
            github_url || "",
            live_url || "",
            category || "Other",
            featured ? 1 : 0,
            projectId
        );

        if (result.changes === 0) {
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

const deleteProject = (req, res) => {

    try {

        const projectId = Number(req.params.id);

        if (!Number.isSafeInteger(projectId) || projectId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID."
            });
        }

        const result = db.prepare(
            "DELETE FROM projects WHERE id = ?"
        ).run(projectId);

        if (result.changes === 0) {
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
