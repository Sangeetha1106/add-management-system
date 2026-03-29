/**
 * Quotation Routes
 * Purpose: Define HTTP endpoints for quotation module operations
 * Maps controller methods to specific routes with appropriate HTTP methods
 */

const express = require('express');
const router = express.Router();
const quotationController = require('./quotation.controller');
const { verifyToken } = require('../../middleware/auth.middleware');

/**
 * @route POST /api/v1/quotations
 * @desc Create a new quotation
 * @access Private
 */
router.post('/', verifyToken, quotationController.createQuotation);

/**
 * @route GET /api/v1/quotations
 * @desc Get all quotations with pagination
 * @access Private
 */
router.get('/', verifyToken, quotationController.getAllQuotations);

/**
 * @route GET /api/v1/quotations/:id
 * @desc Get quotation by ID
 * @access Private
 */
router.get('/:id', verifyToken, quotationController.getQuotationById);

/**
 * @route PUT /api/v1/quotations/:id
 * @desc Update quotation
 * @access Private
 */
router.put('/:id', verifyToken, quotationController.updateQuotation);

/**
 * @route PATCH /api/v1/quotations/:id/status
 * @desc Update quotation status
 * @access Private
 */
router.patch('/:id/status', verifyToken, quotationController.updateQuotationStatus);

/**
 * @route DELETE /api/v1/quotations/:id
 * @desc Delete quotation
 * @access Private
 */
router.delete('/:id', verifyToken, quotationController.deleteQuotation);

module.exports = router;
