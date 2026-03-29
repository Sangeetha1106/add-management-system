/**
 * Screens Model
 * Purpose: Define Screen schema and database table structure
 * Attributes: id, screenNumber, theaterId, totalSeats, screenType, status, createdAt, updatedAt
 */

const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');

const Screens = sequelize.define(
    'Screens',
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        screenNumber: {
            type: DataTypes.STRING(50),
            allowNull: false,
            validate: {
                notEmpty: true,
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
        totalSeats: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1,
            },
        },
        screenType: {
            type: DataTypes.ENUM('2D', '3D', 'IMAX', '4DX'),
            defaultValue: '2D',
        },
        status: {
            type: DataTypes.ENUM('active', 'maintenance', 'inactive'),
            defaultValue: 'active',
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
        tableName: 'screens',
        timestamps: true,
    }
);

module.exports = Screens;
