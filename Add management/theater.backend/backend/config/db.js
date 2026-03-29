/**
 * Database Configuration Module
 * Purpose: Configure and establish PostgreSQL database connection using Sequelize ORM
 * Handles database initialization, model synchronization, and connection pooling
 */

const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

// Initialize Sequelize with PostgreSQL database credentials
const sequelize = new Sequelize(
    process.env.DB_NAME || 'ad_management_system',
    process.env.DB_USER || 'postgres',
    process.env.DB_PASSWORD || 'sangeetha',
    {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 5432,
        dialect: 'postgres',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000,
        },
    }
);

/**
 * Test database connection
 * @async
 * @return {Promise<void>}
 */
const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('✓ Database connection established successfully');
    } catch (error) {
        console.error('✗ Unable to connect to the database:', error.message);
        process.exit(1);
    }
};

/**
 * Synchronize models with database
 * @async
 * @param {boolean} force - If true, recreates all tables (use with caution)
 * @return {Promise<void>}
 */
const syncDB = async (force = false) => {
    try {
        await sequelize.sync({ force });
        console.log('✓ Database models synchronized successfully');
    } catch (error) {
        console.error('✗ Error synchronizing database:', error.message);
        process.exit(1);
    }
};

module.exports = {
    sequelize,
    connectDB,
    syncDB,
};
