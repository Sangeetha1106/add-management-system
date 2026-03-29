/**
 * Ads Routes
 * Purpose: Define HTTP endpoints for advertisement module operations
 * Maps controller methods to specific routes with appropriate HTTP methods
 */

const express = require('express');
const router = express.Router();
const adsController = require('./ads.controller');
const { verifyToken } = require('../../middleware/auth.middleware');

/**
 * @route POST /api/v1/ads
 * @desc Create a new advertisement
 * @access Private
 */
router.post('/', verifyToken, adsController.createAds);

/**
 * @route GET /api/v1/ads
 * @desc Get all advertisements with pagination
 * @access Public
 */
router.get('/', adsController.getAllAds);

/**
 * @route GET /api/v1/ads/:id
 * @desc Get advertisement by ID
 * @access Public
 */
router.get('/:id', adsController.getAdsById);

/**
 * @route PUT /api/v1/ads/:id
 * @desc Update advertisement
 * @access Private
 */
router.put('/:id', verifyToken, adsController.updateAds);

/**
 * @route DELETE /api/v1/ads/:id
 * @desc Delete advertisement
 * @access Private
 */
router.delete('/:id', verifyToken, adsController.deleteAds);

module.exports = router;
