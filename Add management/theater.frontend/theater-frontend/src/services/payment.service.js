// payment.service.js - Service module for handling API calls related to payment management
import api from '../utils/api';

export const getPayments = () => api.get('/payment');
export const createPayment = (data) => api.post('/payment', data);
export const updatePayment = (id, data) => api.put(`/payment/${id}`, data);
export const deletePayment = (id) => api.delete(`/payment/${id}`);