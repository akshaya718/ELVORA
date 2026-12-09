
const { Pool } = require("pg");
const fs = require("fs");
const path = require("path");

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

// Initialize database tables
const initializeDatabase = async () => {
    try {
        const schemaPath = path.join(__dirname, "schema.sql");
        const schema = fs.readFileSync(schemaPath, "utf8");

        await pool.query(schema);

        console.log("ELVORA Neon PostgreSQL Connected Successfully!");

    } catch (error) {
        console.error("Database initialization failed:", error.message);
        throw error;
    }
};

// Export database pool and initialization function
module.exports = pool;
module.exports.initializeDatabase = initializeDatabase;
