
const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

dotenv.config();

const app = express();
app.set("trust proxy", 1);

// Connect SQLite database
const db = require("./database/db");

// Session configuration
const sessionConfig = require("./config/session");

// Authentication routes
const authRoutes = require("./routes/authRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const projectRoutes = require("./routes/projectRoutes");
const skillRoutes = require("./routes/skillRoutes");
const certificateRoutes = require("./routes/certificateRoutes");
const contactRoutes = require("./routes/contactRoutes");

// Security middleware
// Allow Chart.js to load from jsDelivr.
app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                "script-src": [
                    "'self'",
                    "https://cdn.jsdelivr.net"
                ]
            }
        }
    })
);

// Request body middleware
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// Session middleware
app.use(sessionConfig);

// Request rate limiter
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use("/api", apiLimiter);

// Connect routes
app.use("/api/auth", authRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/contact", contactRoutes);

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Backend status API
app.get("/api/status", (req, res) => {
    res.status(200).json({
        success: true,
        project: "ELVORA",
        message: "ELVORA backend is running successfully!",
        environment: process.env.NODE_ENV || "development"
    });
});

// API not found handler
app.use("/api", (req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});

// General error handler
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.status || 500).json({
        success: false,
        message: "Something went wrong on the server."
    });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("-----------------------------------");
    console.log("       ELVORA SERVER STARTED");
    console.log("-----------------------------------");
    console.log(`Server URL: http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
    console.log("-----------------------------------");
});
