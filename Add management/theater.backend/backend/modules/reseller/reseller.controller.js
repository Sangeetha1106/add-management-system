/**
 * Reseller Controller
 * Purpose: Handle HTTP requests and responses for reseller operations
 * Manages request validation, calls service layer, and formats responses
 */

const resellerService = require('./reseller.service');

/**
 * Create a new reseller
 * POST /api/v1/resellers
 */
const createReseller = async (req, res) => {
    try {
        const { name, email, phone, address, commissionRate } = req.body;
        const userId = req.user.id; // From authenticated user

        const reseller = await resellerService.createReseller({
            name,
            email,
            phone,
            address,
            commissionRate,
            userId,
        });

        res.status(201).json({
            success: true,
            message: 'Reseller created successfully',
            data: reseller,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get reseller by ID
 * GET /api/v1/resellers/:id
 */
const getResellerById = async (req, res) => {
    try {
        const { id } = req.params;
        const reseller = await resellerService.getResellerById(id);

        res.status(200).json({
            success: true,
            data: reseller,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get all resellers
 * GET /api/v1/resellers?page=1&limit=10&status=active
 */
const getAllResellers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const filters = {
            status: req.query.status,
            userId: req.query.userId,
        };

        const result = await resellerService.getAllResellers(page, limit, filters);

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
 * Get reseller by email
 * GET /api/v1/resellers/email/:email
 */
const getResellerByEmail = async (req, res) => {
    try {
        const { email } = req.params;
        const reseller = await resellerService.getResellerByEmail(email);

        res.status(200).json({
            success: true,
            data: reseller,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Update reseller
 * PUT /api/v1/resellers/:id
 */
const updateReseller = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedReseller = await resellerService.updateReseller(id, req.body);

        res.status(200).json({
            success: true,
            message: 'Reseller updated successfully',
            data: updatedReseller,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Delete reseller
 * DELETE /api/v1/resellers/:id
 */
const deleteReseller = async (req, res) => {
    try {
        const { id } = req.params;
        const message = await resellerService.deleteReseller(id);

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
    createReseller,
    getResellerById,
    getAllResellers,
    getResellerByEmail,
    updateReseller,
    deleteReseller,
};
