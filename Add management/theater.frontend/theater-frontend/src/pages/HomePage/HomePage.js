// HomePage.js - Home page displaying welcome message and module cards
import React from 'react';
import Card from '../../components/Card';
import './HomePage.css';

const HomePage = () => {
    const modules = [
        {
            id: 1,
            name: 'Ads Management',
            icon: '📢',
            description: 'Manage and track advertisements across all theaters',
            color: '#FF6B6B'
        },
        {
            id: 2,
            name: 'Users Management',
            icon: '👥',
            description: 'View and manage user accounts and profiles',
            color: '#4ECDC4'
        },
        {
            id: 3,
            name: 'Booking Management',
            icon: '🎫',
            description: 'Handle bookings and reservations for shows',
            color: '#45B7D1'
        },
        {
            id: 4,
            name: 'Payment Management',
            icon: '💳',
            description: 'Process and track payment transactions',
            color: '#FFA07A'
        },
        {
            id: 5,
            name: 'Theater Management',
            icon: '🎬',
            description: 'Manage theater properties and locations',
            color: '#98D8C8'
        },
        {
            id: 6,
            name: 'Reseller Management',
            icon: '🏪',
            description: 'Manage reseller accounts and commissions',
            color: '#F7DC6F'
        }
    ];

    const handleCardClick = (moduleName) => {
        console.log(`Navigating to ${moduleName}`);
        // Future: Add routing logic here
    };

    return (
        <div className="home-page">
            <section className="welcome-section">
                <h1>Welcome to Theater Ad Management System</h1>
                <p>Manage all aspects of your theater advertising business in one place</p>
            </section>

            <section className="modules-section">
                <h2>Modules</h2>
                <div className="cards-grid">
                    {modules.map(module => (
                        <Card
                            key={module.id}
                            name={module.name}
                            icon={module.icon}
                            description={module.description}
                            color={module.color}
                            onClick={() => handleCardClick(module.name)}
                        />
                    ))}
                </div>
            </section>

            <section className="stats-section">
                <div className="stat-card">
                    <h3>Key Metrics</h3>
                    <p>Total Ads: <strong>150</strong></p>
                    <p>Active Users: <strong>45</strong></p>
                    <p>Pending Bookings: <strong>23</strong></p>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
