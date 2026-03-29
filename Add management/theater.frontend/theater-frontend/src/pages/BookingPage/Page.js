// BookingPage.js - Page component for managing bookings
import React, { useState } from 'react';
import './Page.css';

const BookingPage = () => {
    const [bookingsList] = useState([
        { id: 1, title: 'Avengers: Endgame', showTime: '7:00 PM', seats: 45, status: 'Confirmed', amount: '$450' },
        { id: 2, title: 'The Lion King', showTime: '9:30 PM', seats: 20, status: 'Pending', amount: '$200' },
        { id: 3, title: 'Inception', showTime: '6:00 PM', seats: 30, status: 'Confirmed', amount: '$300' },
        { id: 4, title: 'Interstellar', showTime: '8:00 PM', seats: 15, status: 'Cancelled', amount: '$150' }
    ]);

    return (
        <div className="page-container booking-page">
            <div className="page-header">
                <h2>Booking Management</h2>
                <button className="add-button">+ New Booking</button>
            </div>
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Booking ID</th>
                            <th>Movie Title</th>
                            <th>Show Time</th>
                            <th>Seats</th>
                            <th>Status</th>
                            <th>Amount</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookingsList.map(booking => (
                            <tr key={booking.id}>
                                <td>{booking.id}</td>
                                <td>{booking.title}</td>
                                <td>{booking.showTime}</td>
                                <td>{booking.seats}</td>
                                <td><span className={`status-badge status-${booking.status.toLowerCase()}`}>{booking.status}</span></td>
                                <td>{booking.amount}</td>
                                <td><button className="action-button">View</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BookingPage;