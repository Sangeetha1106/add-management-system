/**
 * Payment Model
 * Purpose: Define Payment schema and database table structure
 * Attributes: id, bookingId, amount, paymentMethod, transactionId, status, userId, createdAt, updatedAt
 */

const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');

const Payment = sequelize.define(
    'Payment',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        bookingId: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'bookings',
                key: 'id',
            },
        },
        amount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0,
            },
        },
        paymentMethod: {
            type: DataTypes.ENUM('credit_card', 'debit_card', 'upi', 'net_banking', 'wallet'),
            allowNull: false,
        },
        transactionId: {
            type: DataTypes.STRING(255),
            unique: true,
            allowNull: true,
        },
        status: {
            type: DataTypes.ENUM('pending', 'success', 'failed', 'refunded'),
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
        tableName: 'payments',
        timestamps: true,
    }
);

module.exports = Payment;
