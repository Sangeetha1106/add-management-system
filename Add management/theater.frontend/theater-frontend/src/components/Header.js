// Header.js - Component for the application header
import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="app-header">
            <div className="header-container">
                <div className="logo-section">
                    <span className="logo-icon">🎭</span>
                    <h1 className="logo-text">Theater Ad Management System</h1>
                </div>
                <p className="header-tagline">Professional Theater Advertising Platform</p>
            </div>
        </header>
    );
};

export default Header;