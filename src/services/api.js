import axios from 'axios';

// empty baseURL so dev server proxy forwards requests to backend in development
const api = axios.create({
  baseURL: '',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000
});

export default api;