// booking.service.js - Service module for handling API calls related to booking management
import api from '../utils/api';

export const getBookings = () => api.get('/booking');
export const createBooking = (data) => api.post('/booking', data);
export const updateBooking = (id, data) => api.put(`/booking/${id}`, data);
export const deleteBooking = (id) => api.delete(`/booking/${id}`);