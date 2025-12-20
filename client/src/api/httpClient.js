// src/api/httpClient.js
import axios from 'axios';
import { API_BASE_URL } from './endpoints';

const httpClient = axios.create({
  baseURL: API_BASE_URL,
});

// Request Interceptor: Auto-attach Admin Token
httpClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default httpClient;