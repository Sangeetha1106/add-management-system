/**
 * Quotation Model
 * Purpose: Define Quotation schema and database table structure
 * Attributes: id, theaterId, adsId, price, duration, numberOfScreens, status, validTill, userId, createdAt, updatedAt
 */

const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');

const Quotation = sequelize.define(
    'Quotation',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        theaterId: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'theaters',
                key: 'id',
            },
        },
        adsId: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'ads',
                key: 'id',
            },
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0,
            },
        },
        duration: {
            type: DataTypes.INTEGER, // In days
            allowNull: false,
            validate: {
                min: 1,
            },
        },
        numberOfScreens: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1,
            },
        },
        status: {
            type: DataTypes.ENUM('draft', 'sent', 'accepted', 'rejected', 'expired'),
            defaultValue: 'draft',
        },
        validTill: {
            type: DataTypes.DATE,
            allowNull: false,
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
        tableName: 'quotations',
        timestamps: true,
    }
);

module.exports = Quotation;
