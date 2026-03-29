/**
 * Screens Service
 * Purpose: Implement business logic for screen operations
 * Handles validation, data processing, and database interactions
 */

const Screens = require('./screens.model');

/**
 * Create a new screen
 * @async
 * @param {Object} screenData - Screen data
 * @return {Promise<Object>} Created screen object
 */
const createScreen = async (screenData) => {
    try {
        const { screenNumber, theaterId, totalSeats, screenType } = screenData;

        if (!screenNumber || !theaterId || !totalSeats) {
            throw new Error('Screen number, theater ID, and total seats are required');
        }

        const screen = await Screens.create({
            screenNumber,
            theaterId,
            totalSeats,
            screenType: screenType || '2D',
        });

        return screen;
    } catch (error) {
        throw new Error(`Error creating screen: ${error.message}`);
    }
};

/**
 * Get screen by ID
 * @async
 * @param {string} screenId - Screen ID
 * @return {Promise<Object>} Screen object
 */
const getScreenById = async (screenId) => {
    try {
        const screen = await Screens.findByPk(screenId);
        if (!screen) {
            throw new Error('Screen not found');
        }
        return screen;
    } catch (error) {
        throw new Error(`Error fetching screen: ${error.message}`);
    }
};

/**
 * Get all screens with pagination and filters
 * @async
 * @param {number} page - Page number
 * @param {number} limit - Records per page
 * @param {Object} filters - Filter criteria
 * @return {Promise<Object>} Screens list with pagination
 */
const getAllScreens = async (page = 1, limit = 10, filters = {}) => {
    try {
        const offset = (page - 1) * limit;
        const where = {};

        if (filters.theaterId) where.theaterId = filters.theaterId;
        if (filters.screenType) where.screenType = filters.screenType;
        if (filters.status) where.status = filters.status;

        const { count, rows } = await Screens.findAndCountAll({
            where,
            offset,
            limit,
            order: [['screenNumber', 'ASC']],
        });

        return {
            screens: rows,
            pagination: {
                total: count,
                page,
                limit,
                pages: Math.ceil(count / limit),
            },
        };
    } catch (error) {
        throw new Error(`Error fetching screens: ${error.message}`);
    }
};

/**
 * Update screen
 * @async
 * @param {string} screenId - Screen ID
 * @param {Object} updateData - Data to update
 * @return {Promise<Object>} Updated screen object
 */
const updateScreen = async (screenId, updateData) => {
    try {
        const screen = await Screens.findByPk(screenId);
        if (!screen) {
            throw new Error('Screen not found');
        }

        const updatedScreen = await screen.update(updateData);
        return updatedScreen;
    } catch (error) {
        throw new Error(`Error updating screen: ${error.message}`);
    }
};

/**
 * Delete screen
 * @async
 * @param {string} screenId - Screen ID
 * @return {Promise<string>} Success message
 */
const deleteScreen = async (screenId) => {
    try {
        const screen = await Screens.findByPk(screenId);
        if (!screen) {
            throw new Error('Screen not found');
        }

        await screen.destroy();
        return 'Screen deleted successfully';
    } catch (error) {
        throw new Error(`Error deleting screen: ${error.message}`);
    }
};

/**
 * Get screens by theater ID
 * @async
 * @param {string} theaterId - Theater ID
 * @return {Promise<Array>} Array of screens
 */
const getScreensByTheaterId = async (theaterId) => {
    try {
        const screens = await Screens.findAll({
            where: { theaterId },
            order: [['screenNumber', 'ASC']],
        });
        return screens;
    } catch (error) {
        throw new Error(`Error fetching screens for theater: ${error.message}`);
    }
};

module.exports = {
    createScreen,
    getScreenById,
    getAllScreens,
    updateScreen,
    deleteScreen,
    getScreensByTheaterId,
};
