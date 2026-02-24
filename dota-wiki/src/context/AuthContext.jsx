
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem('dota_user_session');
        if (stored) {
            try {
                setUser(JSON.parse(stored));
            } catch (e) {
                localStorage.removeItem('dota_user_session');
            }
        }
        setLoading(false);
    }, []);

    const extractErrorMessage = (e) => {
        const rawMessage = e.response?.data?.message || e.message || e;
        if (typeof rawMessage === 'string') return rawMessage;
        if (Array.isArray(rawMessage)) return rawMessage.join(", ");
        if (typeof rawMessage === 'object') {
            try {
                return rawMessage.message || JSON.stringify(rawMessage);
            } catch {
                return "Unknown archive error";
            }
        }
        return String(rawMessage);
    };

    const login = useCallback(async (email, password) => {
        try {
            const data = await authService.login({ email, password });
            setUser(data.user);
            localStorage.setItem('auth_token', data.access_token);
            localStorage.setItem('dota_user_session', JSON.stringify(data.user));
            return data.user;
        } catch (e) {
            throw new Error(extractErrorMessage(e));
        }
    }, []);

    const register = useCallback(async (email, password, steamId, username) => {
        try {
            const data = await authService.register({ email, password, steamId, username });
            setUser(data.user);
            localStorage.setItem('auth_token', data.access_token);
            localStorage.setItem('dota_user_session', JSON.stringify(data.user));
            return data.user;
        } catch (e) {
            throw new Error(extractErrorMessage(e));
        }
    }, []);

    const getSecurityQuestion = useCallback(async (email) => {
        try {
            const resp = await authService.requestResetPassword(email);
            return resp.question;
        } catch (e) {
            throw new Error(extractErrorMessage(e));
        }
    }, []);

    const confirmReset = useCallback(async (email, answer, newPass) => {
        try {
            const resp = await authService.confirmResetPassword({ email, answer, newPass });
            return resp;
        } catch (e) {
            throw new Error(extractErrorMessage(e));
        }
    }, []);

    const deleteAccount = useCallback(async () => {
        if (!user?.email) return;
        try {
            await authService.deleteAccount(user.email);
            localStorage.removeItem('auth_token');
            localStorage.removeItem('dota_user_session');
            setUser(null);
            window.location.href = '/';
        } catch (e) {
            throw new Error(extractErrorMessage(e));
        }
    }, [user]);

    const updateProfile = useCallback(async (username, avatar) => {
        if (!user?.email) return;
        try {
            const data = await authService.updateProfile({ email: user.email, username, avatar });
            setUser(data.user);
            localStorage.setItem('dota_user_session', JSON.stringify(data.user));
            return data.user;
        } catch (e) {
            throw new Error(extractErrorMessage(e));
        }
    }, [user]);

    const logout = useCallback(() => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('dota_user_session');
        setUser(null);
        window.location.href = '/';
    }, []);

    return (
        <AuthContext.Provider value={{ user, login, register, logout, getSecurityQuestion, confirmReset, deleteAccount, updateProfile, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};
