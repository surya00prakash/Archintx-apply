const express = require("express");
const router = express.Router();

const { getJobs, createJob } = require("../controllers/jobController");
const protect = require("../middleware/authMiddleware");

// Public route
router.get("/", getJobs);

// Staff-only route
router.post("/", protect, createJob);

module.exports = router;