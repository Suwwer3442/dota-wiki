
import axios from 'axios';
const API_BASE_URL = import.meta.env.VITE_API_URL;
const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        if (error.response) {
            console.error('API Error Status:', error.response.status);
        }
        return Promise.reject(error);
    }
);

export const authService = {
    register: (data) => api.post('auth/register', data),
    login: (credentials) => api.post('auth/login', credentials),
    requestResetPassword: (email) => api.get(`auth/security-question?email=${email}`),
    confirmResetPassword: (data) => api.post('auth/confirm-reset', data),
    deleteAccount: (email) => api.post('auth/delete-account', { email }),
    updateProfile: (data) => api.post('auth/update-profile', data),
};

export const heroService = {
    getAll: () => api.get('heroes'),
    getById: (id) => api.get(`heroes/${id}`),
    getRankings: (id) => api.get(`rankings/${id}`),
};

export const itemService = {
    getAll: () => api.get('items'),
    getHeroes: (itemName) => api.get(`items/${itemName}/heroes`),
};

export const adminService = {
    reportError: (type, identifier, error) => api.post('admin/report', { type, identifier, error }),
    getLogs: () => api.get('admin/logs'),
};

export const playerService = {
    getStats: (steamId) => api.get(`player/${steamId}`),
};

export default api;
