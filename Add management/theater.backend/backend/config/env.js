/**
 * Environment Configuration Module
 * Purpose: Centralize all environment variables and provide default values
 * Manages configuration for different application environments (development, production, testing)
 */

const dotenv = require('dotenv');

dotenv.config();

module.exports = {
    // Application Settings
    NODE_ENV: process.env.NODE_ENV || 'development',
    PORT: process.env.PORT || 5000,
    APP_NAME: process.env.APP_NAME || 'Ad Management System',

    // Database Configuration
    DB_HOST: process.env.DB_HOST || 'localhost',
    DB_PORT: process.env.DB_PORT || 5432,
    DB_NAME: process.env.DB_NAME || 'ad_management_system',
    DB_USER: process.env.DB_USER || 'postgres',
    DB_PASSWORD: process.env.DB_PASSWORD || 'password',

    // JWT Configuration
    JWT_SECRET: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    JWT_EXPIRY: process.env.JWT_EXPIRY || '7d',

    // API Configuration
    API_VERSION: process.env.API_VERSION || 'v1',
    BASE_URL: process.env.BASE_URL || 'http://localhost:5000',

    // Email Configuration (for OTP and notifications)
    SMTP_HOST: process.env.SMTP_HOST || '',
    SMTP_PORT: process.env.SMTP_PORT || 587,
    SMTP_USER: process.env.SMTP_USER || '',
    SMTP_PASSWORD: process.env.SMTP_PASSWORD || '',

    // Payment Gateway Configuration
    PAYMENT_API_KEY: process.env.PAYMENT_API_KEY || '',
    PAYMENT_SECRET: process.env.PAYMENT_SECRET || '',

    // Logging
    LOG_LEVEL: process.env.LOG_LEVEL || 'info',

    // CORS Settings
    CORS_ORIGIN: process.env.CORS_ORIGIN || '*',

    // File Upload
    MAX_FILE_SIZE: process.env.MAX_FILE_SIZE || 5242880, // 5MB in bytes
    UPLOAD_DIR: process.env.UPLOAD_DIR || './uploads',
};
