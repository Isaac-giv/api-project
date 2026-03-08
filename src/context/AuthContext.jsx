import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [token, setToken] = useState('');

  // Load from localStorage on initial mount
  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    const storedApiKey = localStorage.getItem('apiKey');
    const storedToken = localStorage.getItem('token');
    if (storedUsername) setUsername(storedUsername);
    if (storedApiKey) setApiKey(storedApiKey);
    if (storedToken) setToken(storedToken);
  }, []);

  // Save to localStorage when values change
  useEffect(() => {
    localStorage.setItem('username', username);
  }, [username]);

  useEffect(() => {
    if (apiKey) localStorage.setItem('apiKey', apiKey);
    else localStorage.removeItem('apiKey');
  }, [apiKey]);

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);

  const logout = () => {
    setUsername('');
    setPassword('');
    setApiKey('');
    setToken('');
    localStorage.removeItem('username');
    localStorage.removeItem('apiKey');
    localStorage.removeItem('token');
  };

  const isAuthenticated = !!token;

  const value = {
    username, setUsername,
    password, setPassword,
    apiKey, setApiKey,
    token, setToken,
    logout,
    isAuthenticated,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);