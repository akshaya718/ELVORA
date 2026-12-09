
const requireAuth = (req, res, next) => {

    // Check whether admin is logged in
    if (!req.session || !req.session.admin) {
        return res.status(401).json({
            success: false,
            message: "Access denied. Please login first."
        });
    }

    // Admin is authenticated
    next();
};

module.exports = requireAuth;
