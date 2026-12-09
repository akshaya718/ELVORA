
const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

// Database file location
const databasePath = path.join(__dirname, "elvora.db");

// Create database connection
const db = new Database(databasePath);

// Enable foreign keys
db.pragma("foreign_keys = ON");

// Read database schema
const schemaPath = path.join(__dirname, "schema.sql");
const schema = fs.readFileSync(schemaPath, "utf8");

// Create tables automatically
db.exec(schema);

console.log("ELVORA SQLite Database Connected Successfully!");

// Export database connection
module.exports = db;
