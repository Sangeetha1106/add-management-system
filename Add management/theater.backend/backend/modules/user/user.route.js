/**
 * User Routes
 * Purpose: Define HTTP endpoints for user module operations
 * Maps controller methods to specific routes with appropriate HTTP methods
 */

const express = require('express');
const router = express.Router();
const userController = require('./user.controller');
const { verifyToken, authorize } = require('../../middleware/auth.middleware');

/**
 * @route POST /api/v1/users/register
 * @desc Register a new user
 * @access Public
 */
router.post('/register', userController.registerUser);

/**
 * @route POST /api/v1/users/login
 * @desc Login user with email and password
 * @access Public
 */
router.post('/login', userController.loginUser);

/**
 * @route GET /api/v1/users
 * @desc Get all users with pagination
 * @access Private (Admin only)
 */
router.get('/', verifyToken, authorize(['admin']), userController.getAllUsers);

/**
 * @route GET /api/v1/users/:id
 * @desc Get user by ID
 * @access Private
 */
router.get('/:id', verifyToken, userController.getUserById);

/**
 * @route PUT /api/v1/users/:id
 * @desc Update user information
 * @access Private
 */
router.put('/:id', verifyToken, userController.updateUser);

/**
 * @route DELETE /api/v1/users/:id
 * @desc Delete user
 * @access Private (Admin only)
 */
router.delete('/:id', verifyToken, authorize(['admin']), userController.deleteUser);

module.exports = router;
