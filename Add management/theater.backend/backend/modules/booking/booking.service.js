/**
 * Booking Service
 * Purpose: Implement business logic for booking operations
 * Handles validation, data processing, and database interactions
 */

const Booking = require('./booking.model');

/**
 * Create a new booking
 * @async
 * @param {Object} bookingData - Booking data
 * @return {Promise<Object>} Created booking object
 */
const createBooking = async (bookingData) => {
    try {
        const { screenId, theaterId, bookingDate, bookedSeats, totalAmount, userId } = bookingData;

        if (!screenId || !theaterId || !bookingDate || !bookedSeats || !totalAmount || !userId) {
            throw new Error('All required fields must be provided');
        }

        if (!Array.isArray(bookedSeats) || bookedSeats.length === 0) {
            throw new Error('Booked seats must be a non-empty array');
        }

        const booking = await Booking.create({
            screenId,
            theaterId,
            bookingDate,
            bookedSeats,
            totalAmount,
            userId,
        });

        return booking;
    } catch (error) {
        throw new Error(`Error creating booking: ${error.message}`);
    }
};

/**
 * Get booking by ID
 * @async
 * @param {string} bookingId - Booking ID
 * @return {Promise<Object>} Booking object
 */
const getBookingById = async (bookingId) => {
    try {
        const booking = await Booking.findByPk(bookingId);
        if (!booking) {
            throw new Error('Booking not found');
        }
        return booking;
    } catch (error) {
        throw new Error(`Error fetching booking: ${error.message}`);
    }
};

/**
 * Get all bookings with pagination and filters
 * @async
 * @param {number} page - Page number
 * @param {number} limit - Records per page
 * @param {Object} filters - Filter criteria
 * @return {Promise<Object>} Bookings list with pagination
 */
const getAllBookings = async (page = 1, limit = 10, filters = {}) => {
    try {
        const offset = (page - 1) * limit;
        const where = {};

        if (filters.userId) where.userId = filters.userId;
        if (filters.screenId) where.screenId = filters.screenId;
        if (filters.theaterId) where.theaterId = filters.theaterId;
        if (filters.status) where.status = filters.status;

        const { count, rows } = await Booking.findAndCountAll({
            where,
            offset,
            limit,
            order: [['bookingDate', 'DESC']],
        });

        return {
            bookings: rows,
            pagination: {
                total: count,
                page,
                limit,
                pages: Math.ceil(count / limit),
            },
        };
    } catch (error) {
        throw new Error(`Error fetching bookings: ${error.message}`);
    }
};

/**
 * Update booking status
 * @async
 * @param {string} bookingId - Booking ID
 * @param {string} status - New status
 * @return {Promise<Object>} Updated booking object
 */
const updateBookingStatus = async (bookingId, status) => {
    try {
        const booking = await Booking.findByPk(bookingId);
        if (!booking) {
            throw new Error('Booking not found');
        }

        const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
        if (!validStatuses.includes(status)) {
            throw new Error('Invalid booking status');
        }

        const updatedBooking = await booking.update({ status });
        return updatedBooking;
    } catch (error) {
        throw new Error(`Error updating booking: ${error.message}`);
    }
};

/**
 * Cancel booking
 * @async
 * @param {string} bookingId - Booking ID
 * @return {Promise<Object>} Cancelled booking object
 */
const cancelBooking = async (bookingId) => {
    try {
        const booking = await Booking.findByPk(bookingId);
        if (!booking) {
            throw new Error('Booking not found');
        }

        if (booking.status === 'cancelled') {
            throw new Error('Booking is already cancelled');
        }

        const cancelledBooking = await booking.update({ status: 'cancelled' });
        return cancelledBooking;
    } catch (error) {
        throw new Error(`Error cancelling booking: ${error.message}`);
    }
};

/**
 * Get user bookings
 * @async
 * @param {string} userId - User ID
 * @return {Promise<Array>} Array of bookings
 */
const getUserBookings = async (userId) => {
    try {
        const bookings = await Booking.findAll({
            where: { userId },
            order: [['bookingDate', 'DESC']],
        });
        return bookings;
    } catch (error) {
        throw new Error(`Error fetching user bookings: ${error.message}`);
    }
};

module.exports = {
    createBooking,
    getBookingById,
    getAllBookings,
    updateBookingStatus,
    cancelBooking,
    getUserBookings,
};
