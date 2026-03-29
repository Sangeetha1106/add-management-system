/**
 * Screens Controller
 * Purpose: Handle HTTP requests and responses for screen operations
 * Manages request validation, calls service layer, and formats responses
 */

const screensService = require('./screens.service');

/**
 * Create a new screen
 * POST /api/v1/screens
 */
const createScreen = async (req, res) => {
    try {
        const { screenNumber, theaterId, totalSeats, screenType } = req.body;

        const screen = await screensService.createScreen({
            screenNumber,
            theaterId,
            totalSeats,
            screenType,
        });

        res.status(201).json({
            success: true,
            message: 'Screen created successfully',
            data: screen,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get screen by ID
 * GET /api/v1/screens/:id
 */
const getScreenById = async (req, res) => {
    try {
        const { id } = req.params;
        const screen = await screensService.getScreenById(id);

        res.status(200).json({
            success: true,
            data: screen,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get all screens
 * GET /api/v1/screens?page=1&limit=10&theaterId=xyz
 */
const getAllScreens = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const filters = {
            theaterId: req.query.theaterId,
            screenType: req.query.screenType,
            status: req.query.status,
        };

        const result = await screensService.getAllScreens(page, limit, filters);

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
 * Get screens by theater ID
 * GET /api/v1/screens/theater/:theaterId
 */
const getScreensByTheaterId = async (req, res) => {
    try {
        const { theaterId } = req.params;
        const screens = await screensService.getScreensByTheaterId(theaterId);

        res.status(200).json({
            success: true,
            data: screens,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Update screen
 * PUT /api/v1/screens/:id
 */
const updateScreen = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedScreen = await screensService.updateScreen(id, req.body);

        res.status(200).json({
            success: true,
            message: 'Screen updated successfully',
            data: updatedScreen,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Delete screen
 * DELETE /api/v1/screens/:id
 */
const deleteScreen = async (req, res) => {
    try {
        const { id } = req.params;
        const message = await screensService.deleteScreen(id);

        res.status(200).json({
            success: true,
            message,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createScreen,
    getScreenById,
    getAllScreens,
    getScreensByTheaterId,
    updateScreen,
    deleteScreen,
};
