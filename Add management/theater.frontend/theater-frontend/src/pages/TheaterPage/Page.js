// TheaterPage.js - Page component for managing theaters
import React, { useState } from 'react';
import './Page.css';

const TheaterPage = () => {
    const [theatersList] = useState([
        { id: 1, name: 'Downtown Cinema', location: 'New York', screens: 8, capacity: 1200, status: 'Active' },
        { id: 2, name: 'Plaza Theater', location: 'Los Angeles', screens: 10, capacity: 1500, status: 'Active' },
        { id: 3, name: 'Star Theater', location: 'Chicago', screens: 6, capacity: 900, status: 'Maintenance' },
        { id: 4, name: 'Central Hall', location: 'Boston', screens: 5, capacity: 750, status: 'Active' }
    ]);

    return (
        <div className="page-container theater-page">
            <div className="page-header">
                <h2>Theater Management</h2>
                <button className="add-button">+ Add Theater</button>
            </div>
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Theater Name</th>
                            <th>Location</th>
                            <th>Screens</th>
                            <th>Capacity</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {theatersList.map(theater => (
                            <tr key={theater.id}>
                                <td>{theater.id}</td>
                                <td>{theater.name}</td>
                                <td>{theater.location}</td>
                                <td>{theater.screens}</td>
                                <td>{theater.capacity}</td>
                                <td><span className={`status-badge status-${theater.status.toLowerCase()}`}>{theater.status}</span></td>
                                <td><button className="action-button">Edit</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TheaterPage;