// PaymentPage.js - Page component for managing payments
import React, { useState } from 'react';
import './Page.css';

const PaymentPage = () => {
    const [paymentsList] = useState([
        { id: 1, transactionId: 'TXN001', amount: '$450', method: 'Credit Card', date: '2026-03-26', status: 'Completed' },
        { id: 2, transactionId: 'TXN002', amount: '$200', method: 'Debit Card', date: '2026-03-25', status: 'Completed' },
        { id: 3, transactionId: 'TXN003', amount: '$350', method: 'PayPal', date: '2026-03-24', status: 'Pending' },
        { id: 4, transactionId: 'TXN004', amount: '$150', method: 'Bank Transfer', date: '2026-03-23', status: 'Failed' }
    ]);

    return (
        <div className="page-container payment-page">
            <div className="page-header">
                <h2>Payment Management</h2>
                <button className="add-button">+ New Payment</button>
            </div>
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Transaction ID</th>
                            <th>Amount</th>
                            <th>Method</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paymentsList.map(payment => (
                            <tr key={payment.id}>
                                <td>{payment.id}</td>
                                <td>{payment.transactionId}</td>
                                <td>{payment.amount}</td>
                                <td>{payment.method}</td>
                                <td>{payment.date}</td>
                                <td><span className={`status-badge status-${payment.status.toLowerCase()}`}>{payment.status}</span></td>
                                <td><button className="action-button">View</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PaymentPage;