/**
 * Booking Model
 * Purpose: Define Booking schema and database table structure
 * Attributes: id, screenId, theaterId, bookingDate, bookedSeats, totalAmount, status, userId, createdAt, updatedAt
 */

const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');

const Booking = sequelize.define(
    'Booking',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        screenId: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'screens',
                key: 'id',
            },
        },
        theaterId: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'theaters',
                key: 'id',
            },
        },
        bookingDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        bookedSeats: {
            type: DataTypes.JSON,
            allowNull: false, // Array of seat numbers
        },
        totalAmount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0,
            },
        },
        status: {
            type: DataTypes.ENUM('pending', 'confirmed', 'cancelled', 'completed'),
            defaultValue: 'pending',
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id',
            },
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
        updatedAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        tableName: 'bookings',
        timestamps: true,
    }
);

module.exports = Booking;
