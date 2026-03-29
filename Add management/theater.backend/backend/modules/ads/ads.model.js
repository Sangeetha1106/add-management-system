/**
 * Ads Model
 * Purpose: Define Advertisement schema and database table structure
 * Attributes: id, title, description, budget, startDate, endDate, status, userId, createdAt, updatedAt
 */

const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');

const Ads = sequelize.define(
    'Ads',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        title: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {
                notEmpty: true,
            },
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        budget: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0,
            },
        },
        startDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        endDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM('draft', 'active', 'paused', 'completed', 'rejected'),
            defaultValue: 'draft',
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
        tableName: 'ads',
        timestamps: true,
    }
);

module.exports = Ads;
