const pool = require("../config/db");

// Find user by email
const findUserByEmail = async (email) => {
    const query = `
        SELECT * FROM users
        WHERE email = $1
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0];
};

// Create a new user
const createUser = async (name, email, passwordHash) => {
    const query = `
        INSERT INTO users (name, email, password_hash)
        VALUES ($1, $2, $3)
        RETURNING id, name, email, created_at
    `;

    const result = await pool.query(query, [
        name,
        email,
        passwordHash
    ]);

    return result.rows[0];
};

const findUserById = async (userId) => {

    const query = `
        SELECT id, name, email, created_at, updated_at
        FROM users
        WHERE id = $1
    `;

    const result = await pool.query(query, [userId]);

    return result.rows[0];
};

const updateUserProfile = async (userId, name) => {

    const query = `
        UPDATE users
        SET name = $1,
            updated_at = NOW()
        WHERE id = $2
        RETURNING id, name, email, created_at, updated_at
    `;

    const result = await pool.query(query, [name, userId]);

    return result.rows[0];
};

module.exports = {
    findUserByEmail,
    createUser,
    findUserById,
    updateUserProfile
};