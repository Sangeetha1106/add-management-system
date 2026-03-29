// theater.service.js - Service module for handling API calls related to theater management
import api from '../utils/api';

export const getTheaters = () => api.get('/theater');
export const createTheater = (data) => api.post('/theater', data);
export const updateTheater = (id, data) => api.put(`/theater/${id}`, data);
export const deleteTheater = (id) => api.delete(`/theater/${id}`);