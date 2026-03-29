/**
 * Payment Routes
 * Purpose: Define HTTP endpoints for payment module operations
 * Maps controller methods to specific routes with appropriate HTTP methods
 */

const express = require('express');
const router = express.Router();
const paymentController = require('./payment.controller');
const { verifyToken } = require('../../middleware/auth.middleware');

/**
 * @route POST /api/v1/payments
 * @desc Create a new payment
 * @access Private
 */
router.post('/', verifyToken, paymentController.createPayment);

/**
 * @route GET /api/v1/payments
 * @desc Get all payments with pagination
 * @access Private (Admin)
 */
router.get('/', verifyToken, paymentController.getAllPayments);

/**
 * @route GET /api/v1/payments/user/my-payments
 * @desc Get current user's payments
 * @access Private
 */
router.get('/user/my-payments', verifyToken, paymentController.getUserPayments);

/**
 * @route GET /api/v1/payments/:id
 * @desc Get payment by ID
 * @access Private
 */
router.get('/:id', verifyToken, paymentController.getPaymentById);

/**
 * @route PATCH /api/v1/payments/:id/status
 * @desc Update payment status
 * @access Private (Admin)
 */
router.patch('/:id/status', verifyToken, paymentController.updatePaymentStatus);

/**
 * @route PATCH /api/v1/payments/:id/refund
 * @desc Process payment refund
 * @access Private (Admin)
 */
router.patch('/:id/refund', verifyToken, paymentController.processRefund);

module.exports = router;
