// helpers.js - Utility module containing helper functions for common operations
export const formatCurrency = (amount) => {
    return `$${amount.toFixed(2)}`;
};

export const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
};