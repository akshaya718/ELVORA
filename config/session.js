
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);

const db = require("../database/db");

const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret) {
    throw new Error("SESSION_SECRET is missing from the .env file");
}

const sessionConfig = session({
    store: new pgSession({
        pool: db,
        tableName: "user_sessions",
        createTableIfMissing: true
    }),

    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,

    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 1000 * 60 * 60 * 2
    }
});

module.exports = sessionConfig;
