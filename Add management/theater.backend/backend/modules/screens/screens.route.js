/**
 * Screens Routes
 * Purpose: Define HTTP endpoints for screen module operations
 * Maps controller methods to specific routes with appropriate HTTP methods
 */

const express = require('express');
const router = express.Router();
const screensController = require('./screens.controller');
const { verifyToken } = require('../../middleware/auth.middleware');

/**
 * @route POST /api/v1/screens
 * @desc Create a new screen
 * @access Private
 */
router.post('/', verifyToken, screensController.createScreen);

/**
 * @route GET /api/v1/screens
 * @desc Get all screens with pagination
 * @access Public
 */
router.get('/', screensController.getAllScreens);

/**
 * @route GET /api/v1/screens/theater/:theaterId
 * @desc Get screens by theater ID
 * @access Public
 */
router.get('/theater/:theaterId', screensController.getScreensByTheaterId);

/**
 * @route GET /api/v1/screens/:id
 * @desc Get screen by ID
 * @access Public
 */
router.get('/:id', screensController.getScreenById);

/**
 * @route PUT /api/v1/screens/:id
 * @desc Update screen
 * @access Private
 */
router.put('/:id', verifyToken, screensController.updateScreen);

/**
 * @route DELETE /api/v1/screens/:id
 * @desc Delete screen
 * @access Private
 */
router.delete('/:id', verifyToken, screensController.deleteScreen);

module.exports = router;
