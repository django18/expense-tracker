import axios from 'axios';

// Support both local development and Docker deployment
// In Docker: Use /api (proxied through Nginx)
// In local dev: Use http://localhost:5001/api
const baseURL = import.meta.env.VITE_API_URL || '/api';

const API = axios.create({
  baseURL,
  withCredentials: true, // Enable sending cookies with requests
});

export const authAPI = {
  signup: (username: string, email: string, password: string) =>
    API.post('/auth/signup', { username, email, password }),
  login: (email: string, password: string) => API.post('/auth/login', { email, password }),
  logout: () => API.post('/auth/logout'),
};

interface CreateTransactionPayload {
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
}

export const transactionAPI = {
  getAll: () => API.get('/transactions'),
  create: (data: CreateTransactionPayload) => API.post('/transactions', data),
  delete: (id: string) => API.delete(`/transactions/${id}`),
  getSummary: () => API.get('/transactions/summary'),
};

export default API;
