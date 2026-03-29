/**
 * Ads Service
 * Purpose: Implement business logic for advertisement operations
 * Handles validation, data processing, and database interactions
 */

const Ads = require('./ads.model');

/**
 * Create a new advertisement
 * @async
 * @param {Object} adsData - Advertisement data
 * @return {Promise<Object>} Created ad object
 */
const createAds = async (adsData) => {
    try {
        const { title, description, budget, startDate, endDate, userId } = adsData;

        // Validation
        if (!title || !budget || !startDate || !endDate || !userId) {
            throw new Error('Title, budget, startDate, endDate, and userId are required');
        }

        if (new Date(startDate) >= new Date(endDate)) {
            throw new Error('Start date must be before end date');
        }

        const ad = await Ads.create({
            title,
            description,
            budget,
            startDate,
            endDate,
            userId,
        });

        return ad;
    } catch (error) {
        throw new Error(`Error creating advertisement: ${error.message}`);
    }
};

/**
 * Get advertisement by ID
 * @async
 * @param {string} adId - Advertisement ID
 * @return {Promise<Object>} Advertisement object
 */
const getAdsById = async (adId) => {
    try {
        const ad = await Ads.findByPk(adId);
        if (!ad) {
            throw new Error('Advertisement not found');
        }
        return ad;
    } catch (error) {
        throw new Error(`Error fetching advertisement: ${error.message}`);
    }
};

/**
 * Get all advertisements with pagination and filters
 * @async
 * @param {number} page - Page number
 * @param {number} limit - Records per page
 * @param {Object} filters - Filter criteria
 * @return {Promise<Object>} Ads list with pagination
 */
const getAllAds = async (page = 1, limit = 10, filters = {}) => {
    try {
        const offset = (page - 1) * limit;
        const where = {};

        if (filters.status) where.status = filters.status;
        if (filters.userId) where.userId = filters.userId;

        const { count, rows } = await Ads.findAndCountAll({
            where,
            offset,
            limit,
            order: [['createdAt', 'DESC']],
        });

        return {
            ads: rows,
            pagination: {
                total: count,
                page,
                limit,
                pages: Math.ceil(count / limit),
            },
        };
    } catch (error) {
        throw new Error(`Error fetching advertisements: ${error.message}`);
    }
};

/**
 * Update advertisement
 * @async
 * @param {string} adId - Advertisement ID
 * @param {Object} updateData - Data to update
 * @return {Promise<Object>} Updated ad object
 */
const updateAds = async (adId, updateData) => {
    try {
        const ad = await Ads.findByPk(adId);
        if (!ad) {
            throw new Error('Advertisement not found');
        }

        // Validate date range if updating dates
        if (updateData.startDate && updateData.endDate) {
            if (new Date(updateData.startDate) >= new Date(updateData.endDate)) {
                throw new Error('Start date must be before end date');
            }
        }

        const updatedAd = await ad.update(updateData);
        return updatedAd;
    } catch (error) {
        throw new Error(`Error updating advertisement: ${error.message}`);
    }
};

/**
 * Delete advertisement
 * @async
 * @param {string} adId - Advertisement ID
 * @return {Promise<string>} Success message
 */
const deleteAds = async (adId) => {
    try {
        const ad = await Ads.findByPk(adId);
        if (!ad) {
            throw new Error('Advertisement not found');
        }

        await ad.destroy();
        return 'Advertisement deleted successfully';
    } catch (error) {
        throw new Error(`Error deleting advertisement: ${error.message}`);
    }
};

module.exports = {
    createAds,
    getAdsById,
    getAllAds,
    updateAds,
    deleteAds,
};
