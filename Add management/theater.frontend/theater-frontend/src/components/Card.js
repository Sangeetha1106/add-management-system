// Card.js - Reusable card component for displaying module information
import React, { useState } from 'react';
import './Card.css';

const Card = ({ name, icon, description, color, onClick }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`card ${isHovered ? 'card-hovered' : ''}`}
            style={{ borderTopColor: color }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={onClick}
        >
            <div className="card-icon" style={{ color }}>
                {icon}
            </div>
            <h3 className="card-title">{name}</h3>
            <p className="card-description">{description}</p>
            <div className="card-footer">
                <button className="card-button" style={{ backgroundColor: color }}>
                    View Details →
                </button>
            </div>
        </div>
    );
};

export default Card;
