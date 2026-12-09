const db = require("../database/db");
const bcrypt = require("bcrypt");

// Admin login
const loginAdmin = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Username and password are required"
            });
        }

        // Find admin account
        const result = await db.query(
            "SELECT * FROM admins WHERE username = $1",
            [username]
        );

        const admin = result.rows[0];

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password"
            });
        }

        // Verify password
        const passwordMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password"
            });
        }

        // Regenerate session
        req.session.regenerate((err) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Unable to create login session"
                });
            }

            req.session.admin = {
                id: admin.id,
                username: admin.username
            };

            req.session.save((saveError) => {
                if (saveError) {
                    return res.status(500).json({
                        success: false,
                        message: "Unable to save login session"
                    });
                }

                return res.status(200).json({
                    success: true,
                    message: "Admin login successful",
                    admin: {
                        id: admin.id,
                        username: admin.username
                    }
                });
            });
        });

    } catch (error) {
        console.error("Admin login error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// Admin logout
const logoutAdmin = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to logout"
            });
        }

        res.clearCookie("connect.sid");

        return res.status(200).json({
            success: true,
            message: "Admin logout successful"
        });
    });
};

// Check admin login status
const checkAdmin = (req, res) => {
    if (!req.session || !req.session.admin) {
        return res.status(401).json({
            success: false,
            message: "Not authenticated"
        });
    }

    return res.status(200).json({
        success: true,
        admin: req.session.admin
    });
};

module.exports = {
    loginAdmin,
    logoutAdmin,
    checkAdmin
};