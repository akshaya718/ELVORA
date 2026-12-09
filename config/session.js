
const session = require("express-session");

const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret) {
    throw new Error("SESSION_SECRET is missing from the .env file");
}

const sessionConfig = session({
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
