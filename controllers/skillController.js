const db = require("../database/db");

// Get all skills
const getAllSkills = async (req, res) => {
    try {
        const result = await db.query(
            "SELECT * FROM skills ORDER BY created_at DESC"
        );

        return res.status(200).json({
            success: true,
            skills: result.rows
        });

    } catch (error) {
        console.error("Get skills error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch skills."
        });
    }
};

// Add a new skill
const addSkill = async (req, res) => {
    try {
        const { name, category, proficiency } = req.body;

        if (!name || !category) {
            return res.status(400).json({
                success: false,
                message: "Skill name and category are required."
            });
        }

        const level = Number(proficiency ?? 50);

        if (!Number.isInteger(level) || level < 0 || level > 100) {
            return res.status(400).json({
                success: false,
                message: "Proficiency must be between 0 and 100."
            });
        }

        const result = await db.query(`
            INSERT INTO skills (name, category, proficiency)
            VALUES ($1, $2, $3)
            RETURNING id
        `, [name.trim(), category.trim(), level]);

        return res.status(201).json({
            success: true,
            message: "Skill added successfully.",
            skillId: result.rows[0].id
        });

    } catch (error) {
        console.error("Add skill error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to add skill."
        });
    }
};

// Update an existing skill
const updateSkill = async (req, res) => {
    try {
        const skillId = Number(req.params.id);
        const { name, category, proficiency } = req.body;

        if (!Number.isSafeInteger(skillId) || skillId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid skill ID."
            });
        }

        if (!name || !category) {
            return res.status(400).json({
                success: false,
                message: "Skill name and category are required."
            });
        }

        const level = Number(proficiency ?? 50);

        if (!Number.isInteger(level) || level < 0 || level > 100) {
            return res.status(400).json({
                success: false,
                message: "Proficiency must be between 0 and 100."
            });
        }

        const result = await db.query(`
            UPDATE skills
            SET name = $1, category = $2, proficiency = $3
            WHERE id = $4
            RETURNING id
        `, [name.trim(), category.trim(), level, skillId]);

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Skill not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Skill updated successfully."
        });

    } catch (error) {
        console.error("Update skill error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update skill."
        });
    }
};

// Delete a skill
const deleteSkill = async (req, res) => {
    try {
        const skillId = Number(req.params.id);

        if (!Number.isSafeInteger(skillId) || skillId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid skill ID."
            });
        }

        const result = await db.query(
            "DELETE FROM skills WHERE id = $1 RETURNING id",
            [skillId]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Skill not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Skill deleted successfully."
        });

    } catch (error) {
        console.error("Delete skill error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete skill."
        });
    }
};

module.exports = {
    getAllSkills,
    addSkill,
    updateSkill,
    deleteSkill
};