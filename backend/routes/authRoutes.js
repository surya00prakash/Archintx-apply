
const express = require("express");
const router = express.Router();

const { staffLogin } = require("../controllers/authController");

// POST /auth/login
router.post("/login", staffLogin);

module.exports = router;
