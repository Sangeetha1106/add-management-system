/**
 * Reseller Service
 * Purpose: Implement business logic for reseller operations
 * Handles validation, data processing, and database interactions
 */

const Reseller = require('./reseller.model');

/**
 * Create a new reseller
 * @async
 * @param {Object} resellerData - Reseller data
 * @return {Promise<Object>} Created reseller object
 */
const createReseller = async (resellerData) => {
    try {
        const { name, email, phone, address, commissionRate, userId } = resellerData;

        if (!name || !email || !phone || !userId) {
            throw new Error('Name, email, phone, and userId are required');
        }

        // Check if email already exists
        const existingReseller = await Reseller.findOne({ where: { email } });
        if (existingReseller) {
            throw new Error('Email already registered as reseller');
        }

        const reseller = await Reseller.create({
            name,
            email,
            phone,
            address,
            commissionRate: commissionRate || 5,
            userId,
        });

        return reseller;
    } catch (error) {
        throw new Error(`Error creating reseller: ${error.message}`);
    }
};

/**
 * Get reseller by ID
 * @async
 * @param {string} resellerId - Reseller ID
 * @return {Promise<Object>} Reseller object
 */
const getResellerById = async (resellerId) => {
    try {
        const reseller = await Reseller.findByPk(resellerId);
        if (!reseller) {
            throw new Error('Reseller not found');
        }
        return reseller;
    } catch (error) {
        throw new Error(`Error fetching reseller: ${error.message}`);
    }
};

/**
 * Get all resellers with pagination and filters
 * @async
 * @param {number} page - Page number
 * @param {number} limit - Records per page
 * @param {Object} filters - Filter criteria
 * @return {Promise<Object>} Resellers list with pagination
 */
const getAllResellers = async (page = 1, limit = 10, filters = {}) => {
    try {
        const offset = (page - 1) * limit;
        const where = {};

        if (filters.status) where.status = filters.status;
        if (filters.userId) where.userId = filters.userId;

        const { count, rows } = await Reseller.findAndCountAll({
            where,
            offset,
            limit,
            order: [['createdAt', 'DESC']],
        });

        return {
            resellers: rows,
            pagination: {
                total: count,
                page,
                limit,
                pages: Math.ceil(count / limit),
            },
        };
    } catch (error) {
        throw new Error(`Error fetching resellers: ${error.message}`);
    }
};

/**
 * Update reseller
 * @async
 * @param {string} resellerId - Reseller ID
 * @param {Object} updateData - Data to update
 * @return {Promise<Object>} Updated reseller object
 */
const updateReseller = async (resellerId, updateData) => {
    try {
        const reseller = await Reseller.findByPk(resellerId);
        if (!reseller) {
            throw new Error('Reseller not found');
        }

        // Validate commission rate if being updated
        if (updateData.commissionRate && (updateData.commissionRate < 0 || updateData.commissionRate > 100)) {
            throw new Error('Commission rate must be between 0 and 100');
        }

        const updatedReseller = await reseller.update(updateData);
        return updatedReseller;
    } catch (error) {
        throw new Error(`Error updating reseller: ${error.message}`);
    }
};

/**
 * Delete reseller
 * @async
 * @param {string} resellerId - Reseller ID
 * @return {Promise<string>} Success message
 */
const deleteReseller = async (resellerId) => {
    try {
        const reseller = await Reseller.findByPk(resellerId);
        if (!reseller) {
            throw new Error('Reseller not found');
        }

        await reseller.destroy();
        return 'Reseller deleted successfully';
    } catch (error) {
        throw new Error(`Error deleting reseller: ${error.message}`);
    }
};

/**
 * Get reseller by email
 * @async
 * @param {string} email - Reseller email
 * @return {Promise<Object>} Reseller object
 */
const getResellerByEmail = async (email) => {
    try {
        const reseller = await Reseller.findOne({ where: { email } });
        if (!reseller) {
            throw new Error('Reseller not found');
        }
        return reseller;
    } catch (error) {
        throw new Error(`Error fetching reseller: ${error.message}`);
    }
};

module.exports = {
    createReseller,
    getResellerById,
    getAllResellers,
    updateReseller,
    deleteReseller,
    getResellerByEmail,
};
