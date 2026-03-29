import React from 'react';
import './Quotation.css'; // Importing the CSS for styling

const QuotationPage = () => {
    // 4 mock rows as requested
    const mockQuotations = [
        { id: 1, user: 'John', adName: 'Super Movie Ad', budget: 500, startDate: '28-Mar', endDate: '10-Apr', status: 'Pending' },
        { id: 2, user: 'Alice', adName: 'Theater Promo', budget: 300, startDate: '30-Mar', endDate: '5-Apr', status: 'Approved' },
        { id: 3, user: 'Bob', adName: 'Summer Blockbuster', budget: 400, startDate: '1-Apr', endDate: '15-Apr', status: 'Pending' },
        { id: 4, user: 'Carol', adName: 'Discount Week', budget: 250, startDate: '5-Apr', endDate: '12-Apr', status: 'Rejected' },
    ];

    // Helper function to return the CSS class based on status
    const getStatusClass = (status) => {
        switch (status) {
            case 'Pending':
                return 'status-pending';
            case 'Approved':
                return 'status-approved';
            case 'Rejected':
                return 'status-rejected';
            default:
                return '';
        }
    };

    return (
        <div className="quotations-container">
            <h1 className="quotations-title">Quotation Management</h1>
            <table className="quotations-table">
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Ad Name</th>
                        <th>Budget ($)</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {mockQuotations.map((quote) => (
                        <tr key={quote.id}>
                            <td>{quote.user}</td>
                            <td>{quote.adName}</td>
                            <td>{quote.budget}</td>
                            <td>{quote.startDate}</td>
                            <td>{quote.endDate}</td>
                            <td>
                                <span className={`status-label ${getStatusClass(quote.status)}`}>
                                    {quote.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default QuotationPage;