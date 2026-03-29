/**
 * Payment Controller
 * Purpose: Handle HTTP requests and responses for payment operations
 * Manages request validation, calls service layer, and formats responses
 */

const paymentService = require('./payment.service');

/**
 * Create a new payment
 * POST /api/v1/payments
 */
const createPayment = async (req, res) => {
    try {
        const { bookingId, amount, paymentMethod, transactionId } = req.body;
        const userId = req.user.id; // From authenticated user

        const payment = await paymentService.createPayment({
            bookingId,
            amount,
            paymentMethod,
            transactionId,
            userId,
        });

        res.status(201).json({
            success: true,
            message: 'Payment created successfully',
            data: payment,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get payment by ID
 * GET /api/v1/payments/:id
 */
const getPaymentById = async (req, res) => {
    try {
        const { id } = req.params;
        const payment = await paymentService.getPaymentById(id);

        res.status(200).json({
            success: true,
            data: payment,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get all payments
 * GET /api/v1/payments?page=1&limit=10&status=success
 */
const getAllPayments = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const filters = {
            bookingId: req.query.bookingId,
            userId: req.query.userId,
            status: req.query.status,
            paymentMethod: req.query.paymentMethod,
        };

        const result = await paymentService.getAllPayments(page, limit, filters);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get user payments
 * GET /api/v1/payments/user/my-payments
 */
const getUserPayments = async (req, res) => {
    try {
        const userId = req.user.id; // From authenticated user
        const payments = await paymentService.getUserPayments(userId);

        res.status(200).json({
            success: true,
            data: payments,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Update payment status
 * PATCH /api/v1/payments/:id/status
 */
const updatePaymentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, transactionId } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: 'Status is required',
            });
        }

        const updatedPayment = await paymentService.updatePaymentStatus(id, status, transactionId);

        res.status(200).json({
            success: true,
            message: 'Payment status updated successfully',
            data: updatedPayment,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Process refund
 * PATCH /api/v1/payments/:id/refund
 */
const processRefund = async (req, res) => {
    try {
        const { id } = req.params;
        const refundedPayment = await paymentService.processRefund(id);

        res.status(200).json({
            success: true,
            message: 'Refund processed successfully',
            data: refundedPayment,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createPayment,
    getPaymentById,
    getAllPayments,
    getUserPayments,
    updatePaymentStatus,
    processRefund,
};
