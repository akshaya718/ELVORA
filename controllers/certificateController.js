
const db = require("../database/db");

// Get all certificates
const getAllCertificates = (req, res) => {
    try {
        const certificates = db.prepare(
            "SELECT * FROM certificates ORDER BY created_at DESC"
        ).all();

        return res.status(200).json({
            success: true,
            certificates: certificates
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
const addCertificate = (req, res) => {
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

        const result = db.prepare(`
            INSERT INTO certificates
            (title, organization, issue_date, certificate_url)
            VALUES (?, ?, ?, ?)
        `).run(
            title.trim(),
            organization || "",
            issue_date || "",
            certificate_url || ""
        );

        return res.status(201).json({
            success: true,
            message: "Certificate added successfully.",
            certificateId: result.lastInsertRowid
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
const updateCertificate = (req, res) => {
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

        const result = db.prepare(`
            UPDATE certificates
            SET title = ?,
                organization = ?,
                issue_date = ?,
                certificate_url = ?
            WHERE id = ?
        `).run(
            title.trim(),
            organization || "",
            issue_date || "",
            certificate_url || "",
            certificateId
        );

        if (result.changes === 0) {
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
const deleteCertificate = (req, res) => {
    try {
        const certificateId = Number(req.params.id);

        if (!Number.isSafeInteger(certificateId) || certificateId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid certificate ID."
            });
        }

        const result = db.prepare(
            "DELETE FROM certificates WHERE id = ?"
        ).run(certificateId);

        if (result.changes === 0) {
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
