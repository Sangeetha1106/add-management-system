// AdsPage.js - Page component for managing advertisements
import React, { useState } from 'react';
import './Page.css';

const AdsPage = () => {
    const [adsList] = useState([
        { id: 1, name: 'Summer Movie Promo', duration: '30s', status: 'Active', screens: 5 },
        { id: 2, name: 'Popcorn Sale', duration: '15s', status: 'Active', screens: 8 },
        { id: 3, name: 'New Release Coming', duration: '45s', status: 'Pending', screens: 3 },
        { id: 4, name: 'Theater Membership', duration: '20s', status: 'Inactive', screens: 2 }
    ]);

    return (
        <div className="page-container ads-page">
            <div className="page-header">
                <h2>Ads Management</h2>
                <button className="add-button">+ Add New Ad</button>
            </div>
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Ad Name</th>
                            <th>Duration</th>
                            <th>Status</th>
                            <th>Screens</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {adsList.map(ad => (
                            <tr key={ad.id}>
                                <td>{ad.id}</td>
                                <td>{ad.name}</td>
                                <td>{ad.duration}</td>
                                <td><span className={`status-badge status-${ad.status.toLowerCase()}`}>{ad.status}</span></td>
                                <td>{ad.screens}</td>
                                <td><button className="action-button">Edit</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdsPage;