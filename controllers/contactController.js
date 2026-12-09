
const db = require("../database/db");

// =====================================
// SUBMIT CONTACT MESSAGE (PUBLIC)
// =====================================

const submitContactMessage = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof message !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !message.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide your name, email and message."
            });
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim();
        const cleanSubject =
            typeof subject === "string" ? subject.trim() : "";
        const cleanMessage = message.trim();

        if (
            cleanName.length > 100 ||
            cleanEmail.length > 254 ||
            cleanSubject.length > 150 ||
            cleanMessage.length > 5000
        ) {
            return res.status(400).json({
                success: false,
                message: "One or more fields exceed the allowed length."
            });
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        const result = await db.query(`
            INSERT INTO contact_messages
            (name, email, subject, message)
            VALUES ($1, $2, $3, $4)
            RETURNING id
        `, [
            cleanName,
            cleanEmail,
            cleanSubject,
            cleanMessage
        ]);

        return res.status(201).json({
            success: true,
            message: "Your message has been sent successfully.",
            messageId: result.rows[0].id
        });

    } catch (error) {
        console.error("Submit contact message error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send your message."
        });
    }
};


// =====================================
// GET ALL CONTACT MESSAGES (ADMIN)
// =====================================

const getAllMessages = async (req, res) => {
    try {
        const result = await db.query(`
            SELECT *
            FROM contact_messages
            ORDER BY created_at DESC
        `);

        return res.status(200).json({
            success: true,
            messages: result.rows
        });

    } catch (error) {
        console.error("Get messages error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load contact messages."
        });
    }
};


// =====================================
// MARK MESSAGE AS READ OR UNREAD
// =====================================

const markMessageAsRead = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const isRead = req.body.is_read;

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid message ID."
            });
        }

        if (isRead !== 0 && isRead !== 1) {
            return res.status(400).json({
                success: false,
                message: "Invalid read status."
            });
        }

        const result = await db.query(`
            UPDATE contact_messages
            SET is_read = $1
            WHERE id = $2
            RETURNING id
        `, [isRead, id]);

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Message not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Message status updated successfully."
        });

    } catch (error) {
        console.error("Update message error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update message status."
        });
    }
};


// =====================================
// DELETE CONTACT MESSAGE (ADMIN)
// =====================================

const deleteMessage = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid message ID."
            });
        }

        const result = await db.query(`
            DELETE FROM contact_messages
            WHERE id = $1
            RETURNING id
        `, [id]);

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Message not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Message deleted successfully."
        });

    } catch (error) {
        console.error("Delete message error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete message."
        });
    }
};


// =====================================
// EXPORT FUNCTIONS
// =====================================

module.exports = {
    submitContactMessage,
    getAllMessages,
    markMessageAsRead,
    deleteMessage
};
