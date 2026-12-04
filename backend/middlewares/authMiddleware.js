
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    try {
        let token;

        // Check Authorization header
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer ")
        ) {
            token = req.headers.authorization.split(" ")[1];

            // Verify JWT
            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            // Fetch user from database
            const user = await User.findById(decoded.id).select("-password");

            // Check if user exists
            if (!user) {
                return res.status(401).json({
                    message: "User not found"
                });
            }

            // Attach user to request
            req.user = user;

            return next();

        }

        return res.status(401).json({
            message: "Not authorized, no token"
        });

    } catch (error) {
        console.error("Auth Middleware Error:", error.message);

        return res.status(401).json({
            message: "Not authorized, token failed"
        });
    }
};

module.exports = { protect };
