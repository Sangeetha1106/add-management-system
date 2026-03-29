// reseller.service.js - Service module for handling API calls related to reseller management
import api from '../utils/api';

export const getResellers = () => api.get('/reseller');
export const createReseller = (data) => api.post('/reseller', data);
export const updateReseller = (id, data) => api.put(`/reseller/${id}`, data);
export const deleteReseller = (id) => api.delete(`/reseller/${id}`);