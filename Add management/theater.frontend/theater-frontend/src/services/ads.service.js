// ads.service.js - Service module for handling API calls related to ads management
import api from '../utils/api';

export const getAds = () => api.get('/ads');
export const createAd = (data) => api.post('/ads', data);
export const updateAd = (id, data) => api.put(`/ads/${id}`, data);
export const deleteAd = (id) => api.delete(`/ads/${id}`);