// ResellerPage.js - Page component for managing resellers
import React, { useState } from 'react';
import './Page.css';

const ResellerPage = () => {
    const [resellersList] = useState([
        { id: 1, name: 'ABC Resellers', contact: 'John Smith', region: 'North America', sales: '$50,000', status: 'Active' },
        { id: 2, name: 'Global Ads Corp', contact: 'Sarah Johnson', region: 'Europe', sales: '$75,000', status: 'Active' },
        { id: 3, name: 'Prime Marketing', contact: 'Mike Brown', region: 'Asia', sales: '$30,000', status: 'Pending' },
        { id: 4, name: 'Star Media', contact: 'Lisa Davis', region: 'South America', sales: '$20,000', status: 'Inactive' }
    ]);

    return (
        <div className="page-container reseller-page">
            <div className="page-header">
                <h2>Reseller Management</h2>
                <button className="add-button">+ Add Reseller</button>
            </div>
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Company Name</th>
                            <th>Contact Person</th>
                            <th>Region</th>
                            <th>Total Sales</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {resellersList.map(reseller => (
                            <tr key={reseller.id}>
                                <td>{reseller.id}</td>
                                <td>{reseller.name}</td>
                                <td>{reseller.contact}</td>
                                <td>{reseller.region}</td>
                                <td>{reseller.sales}</td>
                                <td><span className={`status-badge status-${reseller.status.toLowerCase()}`}>{reseller.status}</span></td>
                                <td><button className="action-button">Edit</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ResellerPage;