
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
    try {
        // Read token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. Please login."
            });
        }

        const token = authHeader.split(" ")[1];

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Allow only staff
        if (decoded.role !== "staff") {
            return res.status(403).json({
                message: "Staff access only"
            });
        }

        req.staff = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = protect;
