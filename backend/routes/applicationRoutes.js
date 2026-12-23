
const express = require("express");
const router = express.Router();

const {
    submitApplication
} = require("../controllers/applicationController");

// POST /applications
router.post("/", submitApplication);

module.exports = router;

