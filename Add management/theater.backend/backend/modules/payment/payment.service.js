/**
 * Payment Service
 * Purpose: Implement business logic for payment operations
 * Handles validation, data processing, and database interactions
 */

const Payment = require('./payment.model');

/**
 * Create a new payment
 * @async
 * @param {Object} paymentData - Payment data
 * @return {Promise<Object>} Created payment object
 */
const createPayment = async (paymentData) => {
    try {
        const { bookingId, amount, paymentMethod, transactionId, userId } = paymentData;

        if (!bookingId || !amount || !paymentMethod || !userId) {
            throw new Error('Required fields must be provided');
        }

        if (amount <= 0) {
            throw new Error('Amount must be greater than 0');
        }

        const payment = await Payment.create({
            bookingId,
            amount,
            paymentMethod,
            transactionId,
            userId,
            status: 'pending',
        });

        return payment;
    } catch (error) {
        throw new Error(`Error creating payment: ${error.message}`);
    }
};

/**
 * Get payment by ID
 * @async
 * @param {string} paymentId - Payment ID
 * @return {Promise<Object>} Payment object
 */
const getPaymentById = async (paymentId) => {
    try {
        const payment = await Payment.findByPk(paymentId);
        if (!payment) {
            throw new Error('Payment not found');
        }
        return payment;
    } catch (error) {
        throw new Error(`Error fetching payment: ${error.message}`);
    }
};

/**
 * Get all payments with pagination and filters
 * @async
 * @param {number} page - Page number
 * @param {number} limit - Records per page
 * @param {Object} filters - Filter criteria
 * @return {Promise<Object>} Payments list with pagination
 */
const getAllPayments = async (page = 1, limit = 10, filters = {}) => {
    try {
        const offset = (page - 1) * limit;
        const where = {};

        if (filters.bookingId) where.bookingId = filters.bookingId;
        if (filters.userId) where.userId = filters.userId;
        if (filters.status) where.status = filters.status;
        if (filters.paymentMethod) where.paymentMethod = filters.paymentMethod;

        const { count, rows } = await Payment.findAndCountAll({
            where,
            offset,
            limit,
            order: [['createdAt', 'DESC']],
        });

        return {
            payments: rows,
            pagination: {
                total: count,
                page,
                limit,
                pages: Math.ceil(count / limit),
            },
        };
    } catch (error) {
        throw new Error(`Error fetching payments: ${error.message}`);
    }
};

/**
 * Update payment status
 * @async
 * @param {string} paymentId - Payment ID
 * @param {string} status - New status
 * @param {string} transactionId - Transaction ID (optional)
 * @return {Promise<Object>} Updated payment object
 */
const updatePaymentStatus = async (paymentId, status, transactionId = null) => {
    try {
        const payment = await Payment.findByPk(paymentId);
        if (!payment) {
            throw new Error('Payment not found');
        }

        const validStatuses = ['pending', 'success', 'failed', 'refunded'];
        if (!validStatuses.includes(status)) {
            throw new Error('Invalid payment status');
        }

        const updateData = { status };
        if (transactionId) {
            updateData.transactionId = transactionId;
        }

        const updatedPayment = await payment.update(updateData);
        return updatedPayment;
    } catch (error) {
        throw new Error(`Error updating payment status: ${error.message}`);
    }
};

/**
 * Process refund
 * @async
 * @param {string} paymentId - Payment ID
 * @return {Promise<Object>} Refunded payment object
 */
const processRefund = async (paymentId) => {
    try {
        const payment = await Payment.findByPk(paymentId);
        if (!payment) {
            throw new Error('Payment not found');
        }

        if (payment.status !== 'success') {
            throw new Error('Can only refund successful payments');
        }

        const refundedPayment = await payment.update({ status: 'refunded' });
        return refundedPayment;
    } catch (error) {
        throw new Error(`Error processing refund: ${error.message}`);
    }
};

/**
 * Get user payments
 * @async
 * @param {string} userId - User ID
 * @return {Promise<Array>} Array of payments
 */
const getUserPayments = async (userId) => {
    try {
        const payments = await Payment.findAll({
            where: { userId },
            order: [['createdAt', 'DESC']],
        });
        return payments;
    } catch (error) {
        throw new Error(`Error fetching user payments: ${error.message}`);
    }
};

module.exports = {
    createPayment,
    getPaymentById,
    getAllPayments,
    updatePaymentStatus,
    processRefund,
    getUserPayments,
};
