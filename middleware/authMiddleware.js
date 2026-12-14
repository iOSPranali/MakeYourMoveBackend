const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {

    // Get authorization header
    const authHeader = req.headers.authorization;

    // Check if token is available
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Access token is required"
        });
    }

    // Extract JWT token
    const token = authHeader.split(" ")[1];

    try {

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"]
            }
        );

        // Attach user ID to request
        req.user = {
            userId: decoded.userId
        };

        // Continue to controller
        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: error.name === "TokenExpiredError"
                ? "Token expired"
                : "Invalid token"
        });
    }
};

module.exports = {
    authenticateToken
};