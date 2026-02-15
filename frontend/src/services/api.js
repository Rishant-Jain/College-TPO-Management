/**
 * API Service for TPO Portal
 * Handles all HTTP requests to the Django backend
 */

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // If error is 401 and we haven't retried yet
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshToken = localStorage.getItem('refresh_token');
                if (refreshToken) {
                    const response = await axios.post(`${API_BASE_URL}/api/auth/token/refresh/`, {
                        refresh: refreshToken,
                    });

                    const { access } = response.data;
                    localStorage.setItem('access_token', access);

                    // Retry original request with new token
                    originalRequest.headers.Authorization = `Bearer ${access}`;
                    return api(originalRequest);
                }
            } catch (refreshError) {
                // Refresh failed, logout user
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                localStorage.removeItem('user');
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (data) => api.post('/api/auth/register/', data),
    login: (data) => api.post('/api/auth/login/', data),
    getProfile: () => api.get('/api/auth/profile/'),
    refreshToken: (refreshToken) => api.post('/api/auth/token/refresh/', { refresh: refreshToken }),
};

// Drives API (placeholder for future implementation)
export const drivesAPI = {
    getAll: (params) => api.get('/api/drives/', { params }),
    getById: (id) => api.get(`/api/drives/${id}/`),
    create: (data) => api.post('/api/drives/', data),
    update: (id, data) => api.put(`/api/drives/${id}/`, data),
    delete: (id) => api.delete(`/api/drives/${id}/`),
};

// Applications API (placeholder for future implementation)
export const applicationsAPI = {
    getAll: (params) => api.get('/api/applications/', { params }),
    getById: (id) => api.get(`/api/applications/${id}/`),
    create: (data) => api.post('/api/applications/', data),
    updateStatus: (id, status) => api.put(`/api/applications/${id}/status/`, { status }),
    withdraw: (id) => api.delete(`/api/applications/${id}/`),
};

// Notifications API (placeholder for future implementation)
export const notificationsAPI = {
    getAll: () => api.get('/api/notifications/'),
    markAsRead: (id) => api.put(`/api/notifications/${id}/read/`),
    markAllAsRead: () => api.put('/api/notifications/mark-all-read/'),
};

export default api;
