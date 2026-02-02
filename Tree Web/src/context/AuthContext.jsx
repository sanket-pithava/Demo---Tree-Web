import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for stored user on mount
    useEffect(() => {
        // Temporarily disabled persistence so you can see the login page on refresh
        // const storedUser = localStorage.getItem('user');
        // if (storedUser) {
        //     setUser(JSON.parse(storedUser));
        // }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        console.log('Login function called with:', email);
        if (email === 'admin@kincore.com' && password === '123456') {
            const userData = { email, role: 'admin', name: 'Admin User' };
            console.log('Credentials correct, setting user state...');
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData));
            return { success: true };
        }
        console.log('Credentials incorrect');
        return { success: false, message: 'Invalid email or password' };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
