import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('fb_explorer_user');
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  });

  const login = (userData) => {
    const profile = {
      name: userData.name || 'John Doe',
      email: userData.email || 'dev@example.com',
      avatar: userData.name ? userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'JD',
      appId: 'app_' + Math.random().toString(36).slice(2, 10),
      joinedAt: new Date().toISOString(),
    };
    localStorage.setItem('fb_explorer_user', JSON.stringify(profile));
    setUser(profile);
  };

  const logout = () => {
    localStorage.removeItem('fb_explorer_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
