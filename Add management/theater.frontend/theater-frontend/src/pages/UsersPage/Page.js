// UsersPage.js - Page component for managing users
import React, { useState } from 'react';
import './Page.css';

const UsersPage = () => {
    const [usersList] = useState([
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', joinDate: '2024-01-15' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Manager', joinDate: '2024-02-20' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', joinDate: '2024-03-10' },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'User', joinDate: '2024-03-15' }
    ]);

    return (
        <div className="page-container users-page">
            <div className="page-header">
                <h2>Users Management</h2>
                <button className="add-button">+ Add New User</button>
            </div>
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Join Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usersList.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td><span className="role-badge">{user.role}</span></td>
                                <td>{user.joinDate}</td>
                                <td><button className="action-button">Edit</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UsersPage;