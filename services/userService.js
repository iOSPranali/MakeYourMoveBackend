const userModel = require("../models/userModel");

const getUserProfile = async (userId) => {

    // Fetch user from database
    const user = await userModel.findUserById(userId);

    // Check whether user exists
    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    // Return user information
    return user;
};

const updateUserProfile = async (userId, name) => {

    // Remove unnecessary spaces
    const normalizedName = name.trim();

    // Update user information in database
    const user = await userModel.updateUserProfile(
        userId,
        normalizedName
    );

    // Check whether user exists
    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

module.exports = {
    getUserProfile,
     updateUserProfile
};