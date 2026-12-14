const express = require("express");
const authController = require("../controllers/authController");

const router = express.Router();

//Registeration API
router.post("/register", authController.register);

// Login API
router.post("/login", authController.login);

module.exports = router;