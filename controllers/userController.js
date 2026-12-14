const userService = require("../services/userService");

const getProfile = async (req, res) => {
    try {

        // Get authenticated user ID
        const userId = req.user.userId;

        // Fetch user profile
        const user = await userService.getUserProfile(userId);

        // Return successful response
        return res.status(200).json({
            success: true,
            message: "User profile fetched successfully",
            data: user
        });

    } catch (error) {
        console.error(error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Internal server error"
        });
    }
};

const updateProfile = async (req, res) => {
    try {

        // Get authenticated user ID
        const userId = req.user.userId;

        // Get name from request body
        const { name } = req.body || {};

        // Validate name
        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Name is required"
            });
        }

        // Validate name length
        if (name.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: "Name cannot exceed 100 characters"
            });
        }

        // Update user profile
        const user = await userService.updateUserProfile(
            userId,
            name
        );

        return res.status(200).json({
            success: true,
            message: "User profile updated successfully",
            data: user
        });

    } catch (error) {
        console.error(error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Internal server error"
        });
    }
};

module.exports = {
    getProfile,
    updateProfile
};