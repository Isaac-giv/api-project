import React from 'react';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';

const AuthPanel = ({ onResponse }) => {
  const { 
    username, setUsername, 
    password, setPassword, 
    setApiKey, setToken, 
    isAuthenticated 
  } = useAuth();

  const handleRegister = async () => {
    try {
      const res = await api.register(username, password);
      onResponse(res.data);
    } catch (err) {
      onResponse(err.response?.data || err.message);
    }
  };

  const handleGetApiKey = async () => {
    try {
      const res = await api.generateApiKey(username, password);
      setApiKey(res.data.apiKey);
      onResponse(res.data);
    } catch (err) {
      onResponse(err.response?.data || err.message);
    }
  };

  const handleGetToken = async () => {
    try {
      const res = await api.getAuthToken(username, password);
      setToken(res.data.token);
      onResponse(res.data);
    } catch (err) {
      onResponse(err.response?.data || err.message);
    }
  };

  return (
    <div className="panel">
      <h3>🔐 Authentication</h3>
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        disabled={isAuthenticated} // optional
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={isAuthenticated} // optional
      />
      {!isAuthenticated && <button onClick={handleRegister}>Register</button>}
      <button onClick={handleGetApiKey}>Get API Key</button>
      <button onClick={handleGetToken}>Get Token</button>
    </div>
  );
};

export default AuthPanel;