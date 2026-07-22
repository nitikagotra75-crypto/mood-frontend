import axios from 'axios';

const  baseURL = import.meta.env.VITE_API_URL || './api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Attach the JWT token to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('moodrunner_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
