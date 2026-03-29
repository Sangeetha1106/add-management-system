/**
 * Theater Controller
 * Purpose: Handle HTTP requests and responses for theater operations
 * Manages request validation, calls service layer, and formats responses
 */

const theaterService = require('./theater.service');

/**
 * Create a new theater
 * POST /api/v1/theaters
 */
const createTheater = async (req, res) => {
    try {
        const { name, address, city, state, zipCode, phone, email } = req.body;
        const ownerUserId = req.user.id; // From authenticated user

        const theater = await theaterService.createTheater({
            name,
            address,
            city,
            state,
            zipCode,
            phone,
            email,
            ownerUserId,
        });

        res.status(201).json({
            success: true,
            message: 'Theater created successfully',
            data: theater,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get theater by ID
 * GET /api/v1/theaters/:id
 */
const getTheaterById = async (req, res) => {
    try {
        const { id } = req.params;
        const theater = await theaterService.getTheaterById(id);

        res.status(200).json({
            success: true,
            data: theater,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get all theaters
 * GET /api/v1/theaters?page=1&limit=10&city=Mumbai
 */
const getAllTheaters = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const filters = {
            city: req.query.city,
            state: req.query.state,
            status: req.query.status,
            ownerUserId: req.query.ownerUserId,
        };

        const result = await theaterService.getAllTheaters(page, limit, filters);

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
 * Update theater
 * PUT /api/v1/theaters/:id
 */
const updateTheater = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedTheater = await theaterService.updateTheater(id, req.body);

        res.status(200).json({
            success: true,
            message: 'Theater updated successfully',
            data: updatedTheater,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Delete theater
 * DELETE /api/v1/theaters/:id
 */
const deleteTheater = async (req, res) => {
    try {
        const { id } = req.params;
        const message = await theaterService.deleteTheater(id);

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
    createTheater,
    getTheaterById,
    getAllTheaters,
    updateTheater,
    deleteTheater,
};
