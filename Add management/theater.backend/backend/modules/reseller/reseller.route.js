/**
 * Reseller Routes
 * Purpose: Define HTTP endpoints for reseller module operations
 * Maps controller methods to specific routes with appropriate HTTP methods
 */

const express = require('express');
const router = express.Router();
const resellerController = require('./reseller.controller');
const { verifyToken, authorize } = require('../../middleware/auth.middleware');

/**
 * @route POST /api/v1/resellers
 * @desc Create a new reseller
 * @access Private (Admin)
 */
router.post('/', verifyToken, authorize(['admin']), resellerController.createReseller);

/**
 * @route GET /api/v1/resellers
 * @desc Get all resellers with pagination
 * @access Private (Admin)
 */
router.get('/', verifyToken, authorize(['admin']), resellerController.getAllResellers);

/**
 * @route GET /api/v1/resellers/:id
 * @desc Get reseller by ID
 * @access Private
 */
router.get('/:id', verifyToken, resellerController.getResellerById);

/**
 * @route GET /api/v1/resellers/email/:email
 * @desc Get reseller by email
 * @access Private
 */
router.get('/email/:email', verifyToken, resellerController.getResellerByEmail);

/**
 * @route PUT /api/v1/resellers/:id
 * @desc Update reseller
 * @access Private (Admin)
 */
router.put('/:id', verifyToken, authorize(['admin']), resellerController.updateReseller);

/**
 * @route DELETE /api/v1/resellers/:id
 * @desc Delete reseller
 * @access Private (Admin)
 */
router.delete('/:id', verifyToken, authorize(['admin']), resellerController.deleteReseller);

module.exports = router;
