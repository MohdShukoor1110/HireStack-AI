import { createContext, useEffect, useState } from 'react';
import { setAuthToken } from '../Services/auth.api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    useEffect(() => {
        setAuthToken(token);
    }, [token]);

    return (
        <AuthContext.Provider value={{ formData, setFormData, token, setToken }}>
            {children}
        </AuthContext.Provider>
    );
};