const express = require("express");
const router = express.Router();

const { getApplications } = require("../controllers/adminController");
const protect = require("../middleware/authMiddleware");

// Staff-only: view candidate applications
router.get("/applications", protect, getApplications);

module.exports = router;
