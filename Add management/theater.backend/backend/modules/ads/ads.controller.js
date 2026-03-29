/**
 * Ads Controller
 * Purpose: Handle HTTP requests and responses for advertisement operations
 * Manages request validation, calls service layer, and formats responses
 */

const adsService = require('./ads.service');

/**
 * Create a new advertisement
 * POST /api/v1/ads
 */
const createAds = async (req, res) => {
    try {
        const { title, description, budget, startDate, endDate } = req.body;
        const userId = req.user.id; // From authenticated user

        const ad = await adsService.createAds({
            title,
            description,
            budget,
            startDate,
            endDate,
            userId,
        });

        res.status(201).json({
            success: true,
            message: 'Advertisement created successfully',
            data: ad,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get advertisement by ID
 * GET /api/v1/ads/:id
 */
const getAdsById = async (req, res) => {
    try {
        const { id } = req.params;
        const ad = await adsService.getAdsById(id);

        res.status(200).json({
            success: true,
            data: ad,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get all advertisements
 * GET /api/v1/ads?page=1&limit=10&status=active
 */
const getAllAds = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const filters = {
            status: req.query.status,
            userId: req.query.userId,
        };

        const result = await adsService.getAllAds(page, limit, filters);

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
 * Update advertisement
 * PUT /api/v1/ads/:id
 */
const updateAds = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedAd = await adsService.updateAds(id, req.body);

        res.status(200).json({
            success: true,
            message: 'Advertisement updated successfully',
            data: updatedAd,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Delete advertisement
 * DELETE /api/v1/ads/:id
 */
const deleteAds = async (req, res) => {
    try {
        const { id } = req.params;
        const message = await adsService.deleteAds(id);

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
    createAds,
    getAdsById,
    getAllAds,
    updateAds,
    deleteAds,
};
