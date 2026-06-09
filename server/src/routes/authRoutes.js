const express = require("express");
const router = express.Router();
const { login, getMe } = require("../controllers/authController");
const { authMiddleware } = require("../middleware/authMiddleware");
const { validateLogin } = require("../middleware/validation");

// Admin login
router.post("/login", validateLogin, login);

// Verify token and get current admin info
router.get("/me", authMiddleware, getMe);

module.exports = router;
