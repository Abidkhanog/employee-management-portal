// src/api/axios.js
// Central Axios instance so the API base URL and shared config live
// in one place instead of being repeated across every request.

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export default api;
