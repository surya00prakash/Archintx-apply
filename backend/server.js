const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const dns = require("dns");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");

const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/jobs", jobRoutes);
app.use("/applications", applicationRoutes);

// Test route
app.get("/api/health", (req, res) => {
    res.json({
        message: "ArchintX Job Apply & Skill-Gap Advisor API is running!",
        database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
    });
});

app.use(express.static(path.join(__dirname, "..", "frontend")));


// Connect MongoDB and start server
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || "0.0.0.0";

const startServer = async () => {
    if (!process.env.MONGO_URI) {
        console.error("Missing MONGO_URI in backend/.env");
        process.exit(1);
    }

    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
        console.error("JWT_SECRET must be set to a random value of at least 32 characters in backend/.env");
        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");

        app.listen(PORT, HOST, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

startServer();
