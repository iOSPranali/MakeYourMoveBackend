const express = require("express");
const userController = require("../controllers/userController");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();

// Get authenticated user's profile
router.get(
    "/profile",
    authenticateToken,
    userController.getProfile
);

module.exports = router;