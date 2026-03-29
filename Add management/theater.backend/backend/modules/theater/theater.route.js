/**
 * Theater Routes
 * Purpose: Define HTTP endpoints for theater module operations
 * Maps controller methods to specific routes with appropriate HTTP methods
 */

const express = require('express');
const router = express.Router();
const theaterController = require('./theater.controller');
const { verifyToken } = require('../../middleware/auth.middleware');

/**
 * @route POST /api/v1/theaters
 * @desc Create a new theater
 * @access Private
 */
router.post('/', verifyToken, theaterController.createTheater);

/**
 * @route GET /api/v1/theaters
 * @desc Get all theaters with pagination
 * @access Public
 */
router.get('/', theaterController.getAllTheaters);

/**
 * @route GET /api/v1/theaters/:id
 * @desc Get theater by ID
 * @access Public
 */
router.get('/:id', theaterController.getTheaterById);

/**
 * @route PUT /api/v1/theaters/:id
 * @desc Update theater
 * @access Private
 */
router.put('/:id', verifyToken, theaterController.updateTheater);

/**
 * @route DELETE /api/v1/theaters/:id
 * @desc Delete theater
 * @access Private
 */
router.delete('/:id', verifyToken, theaterController.deleteTheater);

module.exports = router;
