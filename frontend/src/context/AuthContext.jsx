/**
 * Authentication Context
 * Manages user authentication state across the application
 */

import { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Load user from localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const accessToken = localStorage.getItem('access_token');

        if (storedUser && accessToken) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    // Login function
    const login = async (email, password) => {
        try {
            const response = await authAPI.login({ email, password });

            if (response.data.success) {
                const { user, tokens } = response.data.data;

                // Store tokens and user data
                localStorage.setItem('access_token', tokens.access);
                localStorage.setItem('refresh_token', tokens.refresh);
                localStorage.setItem('user', JSON.stringify(user));

                setUser(user);
                return { success: true, user };
            }

            return { success: false, message: response.data.message };
        } catch (error) {
            const message = error.response?.data?.message || 'Login failed. Please try again.';
            return { success: false, message };
        }
    };

    // Register function
    const register = async (data) => {
        try {
            const response = await authAPI.register(data);

            if (response.data.success) {
                const { user, tokens } = response.data.data;

                // Store tokens and user data
                localStorage.setItem('access_token', tokens.access);
                localStorage.setItem('refresh_token', tokens.refresh);
                localStorage.setItem('user', JSON.stringify(user));

                setUser(user);
                return { success: true, user };
            }

            return { success: false, message: response.data.message };
        } catch (error) {
            const message = error.response?.data?.message || 'Registration failed. Please try again.';
            return { success: false, message };
        }
    };

    // Logout function
    const logout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        setUser(null);
    };

    // Get user profile
    const getProfile = async () => {
        try {
            const response = await authAPI.getProfile();
            if (response.data.success) {
                const userData = response.data.data.user;
                localStorage.setItem('user', JSON.stringify(userData));
                setUser(userData);
                return { success: true, data: response.data.data };
            }
        } catch (error) {
            console.error('Failed to fetch profile:', error);
            return { success: false };
        }
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        getProfile,
        isAuthenticated: !!user,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
