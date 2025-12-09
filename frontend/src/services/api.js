import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// API methods
export const getStates = () => api.get('/states');

export const getSectors = () => api.get('/sectors');

export const getEmissions = (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.state_id) params.append('state_id', filters.state_id);
  if (filters.sector_id) params.append('sector_id', filters.sector_id);
  if (filters.year) params.append('year', filters.year);
  
  return api.get(`/emissions?${params.toString()}`);
};

export const getIndiaSummary = () => api.get('/emissions/india');

export const getStateTrends = (stateId) => api.get(`/emissions/trends/state/${stateId}`);

export const getSectorTrends = (sectorId) => api.get(`/emissions/trends/sector/${sectorId}`);

export default api;
