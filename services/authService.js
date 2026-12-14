const bcrypt = require("bcrypt");
const userModel = require("../models/userModel");
const jwt = require("jsonwebtoken");

const registerUser = async (name, email, password) => {

    email = email.trim().toLowerCase();
    name = name.trim();

    // Check if user already exists
    const existingUser = await userModel.findUserByEmail(email);

    if (existingUser) {
        const error = new Error("Email already registered");
        error.statusCode = 409;
        throw error;
    }

    // Hash the password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create a new user
    try {
        const user = await userModel.createUser(
            name,
            email,
            passwordHash
        );

        return user;

    } catch (error) {
        if (error.code === "23505") {
            const duplicateError = new Error("Email already registered");
            duplicateError.statusCode = 409;
            throw duplicateError;
        }

        throw error;
    }
};



const loginUser = async (email, password) => {

    // Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // Find user in database
    const user = await userModel.findUserByEmail(
        normalizedEmail
    );

    if (!user) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!isPasswordValid) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    // Generate JWT token
    const token = jwt.sign(
        {
            userId: user.id
        },
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: process.env.JWT_EXPIRES_IN || "1h"
        }
    );

    // Return user information and token
    return {
        token: token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    };
};

module.exports = {
    registerUser,
    loginUser
};