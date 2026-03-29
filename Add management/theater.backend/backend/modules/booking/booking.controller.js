/**
 * Booking Controller
 * Purpose: Handle HTTP requests and responses for booking operations
 * Manages request validation, calls service layer, and formats responses
 */

const bookingService = require('./booking.service');

/**
 * Create a new booking
 * POST /api/v1/bookings
 */
const createBooking = async (req, res) => {
    try {
        const { screenId, theaterId, bookingDate, bookedSeats, totalAmount } = req.body;
        const userId = req.user.id; // From authenticated user

        const booking = await bookingService.createBooking({
            screenId,
            theaterId,
            bookingDate,
            bookedSeats,
            totalAmount,
            userId,
        });

        res.status(201).json({
            success: true,
            message: 'Booking created successfully',
            data: booking,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get booking by ID
 * GET /api/v1/bookings/:id
 */
const getBookingById = async (req, res) => {
    try {
        const { id } = req.params;
        const booking = await bookingService.getBookingById(id);

        res.status(200).json({
            success: true,
            data: booking,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Get all bookings
 * GET /api/v1/bookings?page=1&limit=10&status=confirmed
 */
const getAllBookings = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const filters = {
            userId: req.query.userId,
            screenId: req.query.screenId,
            theaterId: req.query.theaterId,
            status: req.query.status,
        };

        const result = await bookingService.getAllBookings(page, limit, filters);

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
 * Get user bookings
 * GET /api/v1/bookings/user/my-bookings
 */
const getUserBookings = async (req, res) => {
    try {
        const userId = req.user.id; // From authenticated user
        const bookings = await bookingService.getUserBookings(userId);

        res.status(200).json({
            success: true,
            data: bookings,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Update booking status
 * PATCH /api/v1/bookings/:id/status
 */
const updateBookingStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: 'Status is required',
            });
        }

        const updatedBooking = await bookingService.updateBookingStatus(id, status);

        res.status(200).json({
            success: true,
            message: 'Booking status updated successfully',
            data: updatedBooking,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * Cancel booking
 * PATCH /api/v1/bookings/:id/cancel
 */
const cancelBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const cancelledBooking = await bookingService.cancelBooking(id);

        res.status(200).json({
            success: true,
            message: 'Booking cancelled successfully',
            data: cancelledBooking,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createBooking,
    getBookingById,
    getAllBookings,
    getUserBookings,
    updateBookingStatus,
    cancelBooking,
};
