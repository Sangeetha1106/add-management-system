/**
 * Quotation Controller
 * Purpose: Handle HTTP requests and responses for quotation operations
 * Manages request validation, calls service layer, and formats responses
 */

const quotationService = require('./quotation.service');

/**
 * Create a new quotation
 * POST /api/v1/quotations
 */
const createQuotation = async (req, res) => {
    try {
        const { theaterId, adsId, price, duration, numberOfScreens, validTill } = req.body;
        const userId = req.user.id; // From authenticated user

        const quotation = await quotationService.createQuotation({
            theaterId,
            adsId,
            price,
            duration,
            numberOfScreens,
            validTill,
            userId,
        });

        res.status(201).json({
            success: true,
            message: 'Quotation created successfully',
            data: quotation,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get quotation by ID
 * GET /api/v1/quotations/:id
 */
const getQuotationById = async (req, res) => {
    try {
        const { id } = req.params;
        const quotation = await quotationService.getQuotationById(id);

        res.status(200).json({
            success: true,
            data: quotation,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get all quotations
 * GET /api/v1/quotations?page=1&limit=10&status=sent
 */
const getAllQuotations = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const filters = {
            theaterId: req.query.theaterId,
            adsId: req.query.adsId,
            userId: req.query.userId,
            status: req.query.status,
        };

        const result = await quotationService.getAllQuotations(page, limit, filters);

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
 * Update quotation
 * PUT /api/v1/quotations/:id
 */
const updateQuotation = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedQuotation = await quotationService.updateQuotation(id, req.body);

        res.status(200).json({
            success: true,
            message: 'Quotation updated successfully',
            data: updatedQuotation,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Update quotation status
 * PATCH /api/v1/quotations/:id/status
 */
const updateQuotationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: 'Status is required',
            });
        }

        const updatedQuotation = await quotationService.updateQuotationStatus(id, status);

        res.status(200).json({
            success: true,
            message: 'Quotation status updated successfully',
            data: updatedQuotation,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Delete quotation
 * DELETE /api/v1/quotations/:id
 */
const deleteQuotation = async (req, res) => {
    try {
        const { id } = req.params;
        const message = await quotationService.deleteQuotation(id);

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
    createQuotation,
    getQuotationById,
    getAllQuotations,
    updateQuotation,
    updateQuotationStatus,
    deleteQuotation,
};
