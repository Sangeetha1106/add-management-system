/**
 * User Service
 * Purpose: Implement business logic for user operations
 * Handles validation, data processing, and database interactions
 */

const User = require('./user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

/**
 * Create a new user
 * @async
 * @param {Object} userData - User data object
 * @return {Promise<Object>} Created user object (without password)
 */
const createUser = async (userData) => {
    try {
        const { name, email, password, phone, role } = userData;

        // Check if user already exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            throw new Error('Email already registered');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            phone,
            role: role || 'user',
        });

        // Remove password from response
        const userResponse = user.toJSON();
        delete userResponse.password;

        return userResponse;
    } catch (error) {
        throw new Error(`Error creating user: ${error.message}`);
    }
};

/**
 * Authenticate user with email and password
 * @async
 * @param {string} email - User email
 * @param {string} password - User password
 * @return {Promise<Object>} User object with JWT token
 */
const authenticateUser = async (email, password) => {
    try {
        const user = await User.findOne({ where: { email } });

        if (!user) {
            throw new Error('Invalid email or password');
        }

        // Compare passwords
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid email or password');
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'your-secret-key-change-in-production',
            { expiresIn: process.env.JWT_EXPIRY || '7d' }
        );

        const userResponse = user.toJSON();
        delete userResponse.password;

        return { user: userResponse, token };
    } catch (error) {
        throw new Error(`Authentication failed: ${error.message}`);
    }
};

/**
 * Get user by ID
 * @async
 * @param {string} userId - User ID
 * @return {Promise<Object>} User object
 */
const getUserById = async (userId) => {
    try {
        const user = await User.findByPk(userId);
        if (!user) {
            throw new Error('User not found');
        }
        const userResponse = user.toJSON();
        delete userResponse.password;
        return userResponse;
    } catch (error) {
        throw new Error(`Error fetching user: ${error.message}`);
    }
};

/**
 * Get all users with pagination
 * @async
 * @param {number} page - Page number (default: 1)
 * @param {number} limit - Records per page (default: 10)
 * @return {Promise<Object>} Users list with pagination info
 */
const getAllUsers = async (page = 1, limit = 10) => {
    try {
        const offset = (page - 1) * limit;
        const { count, rows } = await User.findAndCountAll({
            offset,
            limit,
            attributes: { exclude: ['password'] },
        });

        return {
            users: rows,
            pagination: {
                total: count,
                page,
                limit,
                pages: Math.ceil(count / limit),
            },
        };
    } catch (error) {
        throw new Error(`Error fetching users: ${error.message}`);
    }
};

/**
 * Update user by ID
 * @async
 * @param {string} userId - User ID
 * @param {Object} updateData - Data to update
 * @return {Promise<Object>} Updated user object
 */
const updateUser = async (userId, updateData) => {
    try {
        const user = await User.findByPk(userId);
        if (!user) {
            throw new Error('User not found');
        }

        // Don't allow password update through this method
        const { password, ...safeData } = updateData;

        const updatedUser = await user.update(safeData);
        const userResponse = updatedUser.toJSON();
        delete userResponse.password;

        return userResponse;
    } catch (error) {
        throw new Error(`Error updating user: ${error.message}`);
    }
};

/**
 * Delete user by ID
 * @async
 * @param {string} userId - User ID
 * @return {Promise<string>} Success message
 */
const deleteUser = async (userId) => {
    try {
        const user = await User.findByPk(userId);
        if (!user) {
            throw new Error('User not found');
        }

        await user.destroy();
        return 'User deleted successfully';
    } catch (error) {
        throw new Error(`Error deleting user: ${error.message}`);
    }
};

module.exports = {
    createUser,
    authenticateUser,
    getUserById,
    getAllUsers,
    updateUser,
    deleteUser,
};
