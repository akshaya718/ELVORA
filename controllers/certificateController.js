const db = require("../database/db");

// Get all certificates
const getAllCertificates = async (req, res) => {
    try {
        const result = await db.query(
            "SELECT * FROM certificates ORDER BY created_at DESC"
        );

        return res.status(200).json({
            success: true,
            certificates: result.rows
        });

    } catch (error) {
        console.error("Get certificates error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch certificates."
        });
    }
};


// Add a new certificate
const addCertificate = async (req, res) => {
    try {
        const {
            title,
            organization,
            issue_date,
            certificate_url
        } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Certificate title is required."
            });
        }

        const result = await db.query(`
            INSERT INTO certificates
            (title, organization, issue_date, certificate_url)
            VALUES ($1, $2, $3, $4)
            RETURNING id
        `, [
            title.trim(),
            organization || "",
            issue_date || "",
            certificate_url || ""
        ]);

        return res.status(201).json({
            success: true,
            message: "Certificate added successfully.",
            certificateId: result.rows[0].id
        });

    } catch (error) {
        console.error("Add certificate error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to add certificate."
        });
    }
};


// Update an existing certificate
const updateCertificate = async (req, res) => {
    try {
        const certificateId = Number(req.params.id);

        if (!Number.isSafeInteger(certificateId) || certificateId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid certificate ID."
            });
        }

        const {
            title,
            organization,
            issue_date,
            certificate_url
        } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Certificate title is required."
            });
        }

        const result = await db.query(`
            UPDATE certificates
            SET title = $1,
                organization = $2,
                issue_date = $3,
                certificate_url = $4
            WHERE id = $5
            RETURNING id
        `, [
            title.trim(),
            organization || "",
            issue_date || "",
            certificate_url || "",
            certificateId
        ]);

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Certificate not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Certificate updated successfully."
        });

    } catch (error) {
        console.error("Update certificate error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update certificate."
        });
    }
};


// Delete a certificate
const deleteCertificate = async (req, res) => {
    try {
        const certificateId = Number(req.params.id);

        if (!Number.isSafeInteger(certificateId) || certificateId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid certificate ID."
            });
        }

        const result = await db.query(
            "DELETE FROM certificates WHERE id = $1 RETURNING id",
            [certificateId]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Certificate not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Certificate deleted successfully."
        });

    } catch (error) {
        console.error("Delete certificate error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete certificate."
        });
    }
};


module.exports = {
    getAllCertificates,
    addCertificate,
    updateCertificate,
    deleteCertificate
};