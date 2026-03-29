/**
 * Quotation Service
 * Purpose: Implement business logic for quotation operations
 * Handles validation, data processing, and database interactions
 */

const Quotation = require('./quotation.model');

/**
 * Create a new quotation
 * @async
 * @param {Object} quotationData - Quotation data
 * @return {Promise<Object>} Created quotation object
 */
const createQuotation = async (quotationData) => {
    try {
        const { theaterId, adsId, price, duration, numberOfScreens, validTill, userId } = quotationData;

        if (!theaterId || !adsId || !price || !duration || !numberOfScreens || !validTill || !userId) {
            throw new Error('All required fields must be provided');
        }

        if (new Date(validTill) <= new Date()) {
            throw new Error('Valid till date must be in the future');
        }

        const quotation = await Quotation.create({
            theaterId,
            adsId,
            price,
            duration,
            numberOfScreens,
            validTill,
            userId,
        });

        return quotation;
    } catch (error) {
        throw new Error(`Error creating quotation: ${error.message}`);
    }
};

/**
 * Get quotation by ID
 * @async
 * @param {string} quotationId - Quotation ID
 * @return {Promise<Object>} Quotation object
 */
const getQuotationById = async (quotationId) => {
    try {
        const quotation = await Quotation.findByPk(quotationId);
        if (!quotation) {
            throw new Error('Quotation not found');
        }
        return quotation;
    } catch (error) {
        throw new Error(`Error fetching quotation: ${error.message}`);
    }
};

/**
 * Get all quotations with pagination and filters
 * @async
 * @param {number} page - Page number
 * @param {number} limit - Records per page
 * @param {Object} filters - Filter criteria
 * @return {Promise<Object>} Quotations list with pagination
 */
const getAllQuotations = async (page = 1, limit = 10, filters = {}) => {
    try {
        const offset = (page - 1) * limit;
        const where = {};

        if (filters.theaterId) where.theaterId = filters.theaterId;
        if (filters.adsId) where.adsId = filters.adsId;
        if (filters.userId) where.userId = filters.userId;
        if (filters.status) where.status = filters.status;

        const { count, rows } = await Quotation.findAndCountAll({
            where,
            offset,
            limit,
            order: [['createdAt', 'DESC']],
        });

        return {
            quotations: rows,
            pagination: {
                total: count,
                page,
                limit,
                pages: Math.ceil(count / limit),
            },
        };
    } catch (error) {
        throw new Error(`Error fetching quotations: ${error.message}`);
    }
};

/**
 * Update quotation
 * @async
 * @param {string} quotationId - Quotation ID
 * @param {Object} updateData - Data to update
 * @return {Promise<Object>} Updated quotation object
 */
const updateQuotation = async (quotationId, updateData) => {
    try {
        const quotation = await Quotation.findByPk(quotationId);
        if (!quotation) {
            throw new Error('Quotation not found');
        }

        const updatedQuotation = await quotation.update(updateData);
        return updatedQuotation;
    } catch (error) {
        throw new Error(`Error updating quotation: ${error.message}`);
    }
};

/**
 * Update quotation status
 * @async
 * @param {string} quotationId - Quotation ID
 * @param {string} status - New status
 * @return {Promise<Object>} Updated quotation object
 */
const updateQuotationStatus = async (quotationId, status) => {
    try {
        const quotation = await Quotation.findByPk(quotationId);
        if (!quotation) {
            throw new Error('Quotation not found');
        }

        const validStatuses = ['draft', 'sent', 'accepted', 'rejected', 'expired'];
        if (!validStatuses.includes(status)) {
            throw new Error('Invalid quotation status');
        }

        const updatedQuotation = await quotation.update({ status });
        return updatedQuotation;
    } catch (error) {
        throw new Error(`Error updating quotation status: ${error.message}`);
    }
};

/**
 * Delete quotation
 * @async
 * @param {string} quotationId - Quotation ID
 * @return {Promise<string>} Success message
 */
const deleteQuotation = async (quotationId) => {
    try {
        const quotation = await Quotation.findByPk(quotationId);
        if (!quotation) {
            throw new Error('Quotation not found');
        }

        await quotation.destroy();
        return 'Quotation deleted successfully';
    } catch (error) {
        throw new Error(`Error deleting quotation: ${error.message}`);
    }
};

module.exports = {
    createQuotation,
    getQuotationById,
    getAllQuotations,
    updateQuotation,
    updateQuotationStatus,
    deleteQuotation,
};
