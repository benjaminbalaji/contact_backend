const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");

const tokenValidate = asyncHandler((req, res, next) => {
    let token;

    const authHeader = req.headers.authorization || req.headers.Authorization;

    // 1. Check for Bearer token
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        res.status(401);
        throw new Error("No token provided");
    }

    // 2. Extract token
    token = authHeader.split(" ")[1];

    // 3. Verify token
    try {
        const decoded = jwt.verify(token, process.env.TOKEN);
        req.user = decoded.user;   // attach user data to request
        next();                    // allow request to continue
    } catch (err) {
        res.status(401);
        throw new Error("Invalid or expired token");
    }
});

module.exports = tokenValidate;
