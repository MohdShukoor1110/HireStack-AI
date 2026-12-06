import axios from 'axios';

const api = axios.create({
    baseURL: 'https://hirestack-ai-backend.onrender.com/api',
    withCredentials: true
});

let accessToken = null;
let isRefreshing = false;
let refreshSubscribers = [];

export function setAuthToken(token) {
    accessToken = token;

    if (token) {
        api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
        delete api.defaults.headers.common.Authorization;
    }
}

function subscribeTokenRefresh(callback) {
    refreshSubscribers.push(callback);
}

function onRefreshed(token) {
    refreshSubscribers.forEach((callback) => callback(token));
    refreshSubscribers = [];
}

async function refreshAccessToken() {
    const response = await api.get('/refresh-token');
    return response.data.accessToken;
}

api.interceptors.request.use((config) => {
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry &&
            !originalRequest.url.includes('/refresh-token')
        ) {
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    subscribeTokenRefresh((token) => {
                        if (!token) {
                            return reject(error);
                        }

                        originalRequest.headers.Authorization = `Bearer ${token}`;
                        resolve(api(originalRequest));
                    });
                });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const newAccessToken = await refreshAccessToken();
                setAuthToken(newAccessToken);
                onRefreshed(newAccessToken);
                return api(originalRequest);
            } catch (refreshError) {
                setAuthToken(null);
                onRefreshed(null);
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export async function registerUser({ username, email, password }) {
    try {
        const res = await api.post('/register', {
            username,
            email,
            password
        });
        return res.data;
    } catch (error) {
        console.error(error, 'Error occurred while registering user');
        throw error;
    }
}

export async function loginUser({ email, password }) {
    try {
        const res = await api.post('/login', {
            email,
            password
        });
        return res.data;
    } catch (error) {
        console.error(error, 'Error occurred while logging in user');
        throw error;
    }
}

export async function logoutUser() {
    try {
        const res = await api.get('/logout');
        return res.data;
    } catch (error) {
        console.error(error, 'Error occurred while logging out user');
        throw error;
    }
}

export async function logoutAllUser() {
    try {
        const res = await api.get('/logout-all');
        return res.data;
    } catch (error) {
        console.error(error, 'Error occurred while logging out user');
        throw error;
    }
}

export async function getMeUser(config = {}) {
    try {
        const res = await api.get('/get-me', config);
        return res.data;
    } catch (error) {
        // If request was cancelled by AbortController, don't treat as error
        if (axios.isCancel?.(error) || error.name === 'CanceledError') {
            return Promise.reject(error);
        }
        console.error(error, 'Error occurred while fetching user data');
        throw error;
    }
}

export async function verifyUser({ email, otp }) {
    try {
        const res = await api.post('/verify-email', { email, otp });
        return res.data;
    } catch (error) {
        console.error(error, 'Error occurred while verification of email');
        throw error;
    }
}

export default api;