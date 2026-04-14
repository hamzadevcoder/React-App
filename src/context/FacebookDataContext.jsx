import React, { createContext, useState, useEffect, useContext } from 'react';

// Create context
const FacebookDataContext = createContext(null);

export const FacebookDataProvider = ({ children }) => {
  const [connected, setConnected] = useState(false);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize: check if user is already connected on the backend
  useEffect(() => {
    checkConnectionStatus();
  }, []);

  const checkConnectionStatus = async () => {
    try {
      const res = await fetch('/api/facebook/status');
      if (res.ok) {
        const data = await res.json();
        setConnected(data.connected);
        setProfile(data.profile);
      }
    } catch (err) {
      console.error('Failed to fetch FB connection status:', err);
    } finally {
      setLoading(false);
    }
  };

  const connectAccount = async (shortLivedToken) => {
    try {
      const res = await fetch('/api/facebook/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ shortLivedToken }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Failed to connect');

      setConnected(true);
      setProfile(data.profile);
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, error: err.message };
    }
  };

  const disconnectAccount = async () => {
    try {
      const res = await fetch('/api/facebook/disconnect', { method: 'DELETE' });
      if (res.ok) {
        setConnected(false);
        setProfile(null);
      }
    } catch (err) {
      console.error('Failed to disconnect FB account:', err);
    }
  };

  return (
    <FacebookDataContext.Provider
      value={{
        connected,
        profile,
        loading,
        connectAccount,
        disconnectAccount,
        checkConnectionStatus
      }}
    >
      {children}
    </FacebookDataContext.Provider>
  );
};

export const useFacebookContext = () => useContext(FacebookDataContext);
