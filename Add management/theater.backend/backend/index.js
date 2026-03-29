/**
 * Main Application Entry Point
 * Purpose: Initialize Express server, configure middleware, load routes, and handle errors
 * Sets up the entire backend application and listens on the configured port
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const env = require('./config/env');
const { sequelize, connectDB, syncDB } = require('./config/db');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// ============================================
// Middleware Configuration
// ============================================

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Request logging middleware (basic)
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});
// Root Route (IMPORTANT)
// ============================================

app.get("/", (req, res) => {
    res.json({
        message: "Ad Management Backend API Running 🚀"
    });
});

// ============================================
// Health Check Endpoint
// ============================================

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString(),
    });
});

// ============================================
// API Routes
// ============================================

const apiVersion = env.API_VERSION;

// User routes
app.use(`/api/${apiVersion}/users`, require('./modules/user/user.route'));

// Ads routes
app.use(`/api/${apiVersion}/ads`, require('./modules/ads/ads.route'));

// Theater routes
app.use(`/api/${apiVersion}/theaters`, require('./modules/theater/theater.route'));

// Screens routes
app.use(`/api/${apiVersion}/screens`, require('./modules/screens/screens.route'));

// Booking routes
app.use(`/api/${apiVersion}/bookings`, require('./modules/booking/booking.route'));

// Quotation routes
app.use(`/api/${apiVersion}/quotations`, require('./modules/quotation/quotation.route'));

// Payment routes
app.use(`/api/${apiVersion}/payments`, require('./modules/payment/payment.route'));

// Reseller routes
app.use(`/api/${apiVersion}/resellers`, require('./modules/reseller/reseller.route'));

// ============================================
// 404 Handler
// ============================================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.path,
    });
});



// ============================================
// Global Error Handler
// ============================================

app.use((err, req, res, next) => {
    console.error('Error:', err);

    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';

    res.status(status).json({
        success: false,
        message,
        ...(env.NODE_ENV === 'development' && { error: err }),
    });
});

// ============================================
// Database Connection & Server Start
// ============================================

const startServer = async () => {
    try {
        // Connect to database
        await connectDB();

        // Sync database models (set force: true to recreate tables)
        await syncDB(false);

        // Start server
        const PORT = env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`
╔═══════════════════════════════════════╗
║   Ad Management System Backend         ║
║   Server running on port ${PORT}       ║
║   Environment: ${env.NODE_ENV}         ║
╚═══════════════════════════════════════╝
      `);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

// Handle graceful shutdown
process.on('SIGINT', async () => {
    console.log('\nShutting down gracefully...');
    try {
        await sequelize.close();
        console.log('Database connection closed');
        process.exit(0);
    } catch (error) {
        console.error('Error during shutdown:', error);
        process.exit(1);
    }
});

// Start the server
startServer();

module.exports = app;
