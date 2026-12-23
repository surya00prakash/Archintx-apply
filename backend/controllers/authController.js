
const Staff = require("../models/staff");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Staff login
const staffLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // Find staff account and include password hash
        const staff = await Staff.findOne({
            email: email.toLowerCase()
        }).select("+password");

        if (!staff) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Compare submitted password with stored hash
        const isMatch = await bcrypt.compare(
            password,
            staff.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: staff._id,
                role: staff.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            staff: {
                id: staff._id,
                name: staff.name,
                email: staff.email,
                role: staff.role
            }
        });

    } catch (error) {
        console.error("Login error:", error.message);

        res.status(500).json({
            message: "Login failed"
        });
    }
};

module.exports = { staffLogin };

