/**
 * Helper Functions
 * Purpose: Provide common utility functions used across the application
 * Includes data validation, formatting, and transformation utilities
 */

/**
 * Format date to ISO string
 * @param {Date|string} date - Date to format
 * @return {string} ISO formatted date string
 */
const formatDate = (date) => {
    try {
        return new Date(date).toISOString();
    } catch (error) {
        return null;
    }
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @return {boolean} True if email is valid
 */
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @return {boolean} True if phone is valid
 */
const isValidPhoneNumber = (phone) => {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
};

/**
 * Validate UUID format
 * @param {string} uuid - UUID to validate
 * @return {boolean} True if UUID is valid
 */
const isValidUUID = (uuid) => {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidRegex.test(uuid);
};

/**
 * Calculate pagination offset
 * @param {number} page - Page number (1-indexed)
 * @param {number} limit - Records per page
 * @return {number} Offset value
 */
const getPaginationOffset = (page = 1, limit = 10) => {
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 10));
    return (pageNum - 1) * limitNum;
};

/**
 * Build pagination metadata
 * @param {number} total - Total records
 * @param {number} page - Current page number
 * @param {number} limit - Records per page
 * @return {Object} Pagination metadata
 */
const getPaginationMeta = (total = 0, page = 1, limit = 10) => {
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 10));
    const totalPages = Math.ceil(total / limitNum);

    return {
        total,
        page: pageNum,
        limit: limitNum,
        pages: totalPages,
        hasNextPage: pageNum < totalPages,
        hasPreviousPage: pageNum > 1,
    };
};

/**
 * Format currency amount
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: 'USD')
 * @return {string} Formatted currency string
 */
const formatCurrency = (amount, currency = 'USD') => {
    try {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency,
        }).format(amount);
    } catch (error) {
        return `${currency} ${amount.toFixed(2)}`;
    }
};

/**
 * Remove sensitive fields from object
 * @param {Object} obj - Object to sanitize
 * @param {string[]} fields - Fields to remove
 * @return {Object} Sanitized object
 */
const removeSensitiveFields = (obj, fields = ['password', 'token', 'secret']) => {
    const sanitized = { ...obj };
    fields.forEach(field => {
        if (field in sanitized) {
            delete sanitized[field];
        }
    });
    return sanitized;
};

/**
 * Sleep for specified milliseconds
 * @async
 * @param {number} ms - Milliseconds to sleep
 * @return {Promise<void>}
 */
const sleep = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Generate random string
 * @param {number} length - Length of string to generate
 * @return {string} Random string
 */
const generateRandomString = (length = 10) => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
};

/**
 * Check if value is empty
 * @param {any} value - Value to check
 * @return {boolean} True if value is empty
 */
const isEmpty = (value) => {
    if (value === null || value === undefined) return true;
    if (typeof value === 'string') return value.trim().length === 0;
    if (Array.isArray(value)) return value.length === 0;
    if (typeof value === 'object') return Object.keys(value).length === 0;
    return false;
};

module.exports = {
    formatDate,
    isValidEmail,
    isValidPhoneNumber,
    isValidUUID,
    getPaginationOffset,
    getPaginationMeta,
    formatCurrency,
    removeSensitiveFields,
    sleep,
    generateRandomString,
    isEmpty,
};
