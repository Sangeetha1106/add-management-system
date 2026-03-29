// Navbar.js - Component for the navigation bar
import React, { useState } from 'react';
import './Navbar.css';

const Navbar = ({ onNavClick }) => {
    const [activeTab, setActiveTab] = useState('home');

    const navItems = [
        { id: 'home', label: 'Home', href: '#' },
        { id: 'ads', label: 'Ads', href: '#' },
        { id: 'quotation', label: 'quotation', href: '#' },
        { id: 'users', label: 'Users', href: '#' },
        { id: 'booking', label: 'Booking', href: '#' },
        { id: 'payment', label: 'Payment', href: '#' },
        { id: 'theater', label: 'Theater', href: '#' },
        { id: 'reseller', label: 'Reseller', href: '#' }
    ];

    const handleNavClick = (id) => {
        setActiveTab(id);
        if (onNavClick) onNavClick(id);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <ul className="nav-list">
                    {navItems.map(item => (
                        <li key={item.id} className="nav-item">
                            <a
                                href={item.href}
                                className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick(item.id);
                                }}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;