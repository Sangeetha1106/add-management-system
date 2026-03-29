/**
 * Theater Service
 * Purpose: Implement business logic for theater operations
 * Handles validation, data processing, and database interactions
 */

const Theater = require('./theater.model');

/**
 * Create a new theater
 * @async
 * @param {Object} theaterData - Theater data
 * @return {Promise<Object>} Created theater object
 */
const createTheater = async (theaterData) => {
    try {
        const { name, address, city, state, zipCode, phone, email, ownerUserId } = theaterData;

        if (!name || !address || !city || !state || !ownerUserId) {
            throw new Error('Name, address, city, state, and ownerUserId are required');
        }

        const theater = await Theater.create({
            name,
            address,
            city,
            state,
            zipCode,
            phone,
            email,
            ownerUserId,
        });

        return theater;
    } catch (error) {
        throw new Error(`Error creating theater: ${error.message}`);
    }
};

/**
 * Get theater by ID
 * @async
 * @param {string} theaterId - Theater ID
 * @return {Promise<Object>} Theater object
 */
const getTheaterById = async (theaterId) => {
    try {
        const theater = await Theater.findByPk(theaterId);
        if (!theater) {
            throw new Error('Theater not found');
        }
        return theater;
    } catch (error) {
        throw new Error(`Error fetching theater: ${error.message}`);
    }
};

/**
 * Get all theaters with pagination and filters
 * @async
 * @param {number} page - Page number
 * @param {number} limit - Records per page
 * @param {Object} filters - Filter criteria
 * @return {Promise<Object>} Theaters list with pagination
 */
const getAllTheaters = async (page = 1, limit = 10, filters = {}) => {
    try {
        const offset = (page - 1) * limit;
        const where = {};

        if (filters.city) where.city = filters.city;
        if (filters.state) where.state = filters.state;
        if (filters.status) where.status = filters.status;
        if (filters.ownerUserId) where.ownerUserId = filters.ownerUserId;

        const { count, rows } = await Theater.findAndCountAll({
            where,
            offset,
            limit,
            order: [['createdAt', 'DESC']],
        });

        return {
            theaters: rows,
            pagination: {
                total: count,
                page,
                limit,
                pages: Math.ceil(count / limit),
            },
        };
    } catch (error) {
        throw new Error(`Error fetching theaters: ${error.message}`);
    }
};

/**
 * Update theater
 * @async
 * @param {string} theaterId - Theater ID
 * @param {Object} updateData - Data to update
 * @return {Promise<Object>} Updated theater object
 */
const updateTheater = async (theaterId, updateData) => {
    try {
        const theater = await Theater.findByPk(theaterId);
        if (!theater) {
            throw new Error('Theater not found');
        }

        const updatedTheater = await theater.update(updateData);
        return updatedTheater;
    } catch (error) {
        throw new Error(`Error updating theater: ${error.message}`);
    }
};

/**
 * Delete theater
 * @async
 * @param {string} theaterId - Theater ID
 * @return {Promise<string>} Success message
 */
const deleteTheater = async (theaterId) => {
    try {
        const theater = await Theater.findByPk(theaterId);
        if (!theater) {
            throw new Error('Theater not found');
        }

        await theater.destroy();
        return 'Theater deleted successfully';
    } catch (error) {
        throw new Error(`Error deleting theater: ${error.message}`);
    }
};

module.exports = {
    createTheater,
    getTheaterById,
    getAllTheaters,
    updateTheater,
    deleteTheater,
};
