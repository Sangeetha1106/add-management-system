/**
 * Booking Routes
 * Purpose: Define HTTP endpoints for booking module operations
 * Maps controller methods to specific routes with appropriate HTTP methods
 */

const express = require('express');
const router = express.Router();
const bookingController = require('./booking.controller');
const { verifyToken } = require('../../middleware/auth.middleware');

/**
 * @route POST /api/v1/bookings
 * @desc Create a new booking
 * @access Private
 */
router.post('/', verifyToken, bookingController.createBooking);

/**
 * @route GET /api/v1/bookings
 * @desc Get all bookings with pagination
 * @access Private (Admin)
 */
router.get('/', verifyToken, bookingController.getAllBookings);

/**
 * @route GET /api/v1/bookings/user/my-bookings
 * @desc Get current user's bookings
 * @access Private
 */
router.get('/user/my-bookings', verifyToken, bookingController.getUserBookings);

/**
 * @route GET /api/v1/bookings/:id
 * @desc Get booking by ID
 * @access Private
 */
router.get('/:id', verifyToken, bookingController.getBookingById);

/**
 * @route PATCH /api/v1/bookings/:id/status
 * @desc Update booking status
 * @access Private (Admin)
 */
router.patch('/:id/status', verifyToken, bookingController.updateBookingStatus);

/**
 * @route PATCH /api/v1/bookings/:id/cancel
 * @desc Cancel booking
 * @access Private
 */
router.patch('/:id/cancel', verifyToken, bookingController.cancelBooking);

module.exports = router;
