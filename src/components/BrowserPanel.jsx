import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';

const BrowserPanel = ({ onResponse }) => {
  const { username, password, apiKey, token } = useAuth();
  const [page, setPage] = useState(1);
  const [score, setScore] = useState(3);
  const [secretId, setSecretId] = useState('');

  const handleRandom = async () => {
    try {
      const res = await api.randomSecret();
      onResponse(res.data);
    } catch (err) {
      onResponse(err.response?.data || err.message);
    }
  };

  const handleAll = async () => {
    try {
      const res = await api.getAllSecrets(username, password, page);
      onResponse(res.data);
    } catch (err) {
      onResponse(err.response?.data || err.message);
    }
  };

  const handleFilter = async () => {
    if (!apiKey) return onResponse('Please generate an API key first');
    try {
      const res = await api.filterSecrets(apiKey, score);
      onResponse(res.data);
    } catch (err) {
      onResponse(err.response?.data || err.message);
    }
  };

  const handleMySecrets = async () => {
    if (!token) return onResponse('Please get a token first');
    try {
      const res = await api.getUserSecrets(token);
      onResponse(res.data);
    } catch (err) {
      onResponse(err.response?.data || err.message);
    }
  };

  const handleGetById = async () => {
    if (!token) return onResponse('Please get a token first');
    try {
      const res = await api.getSecretById(token, secretId);
      onResponse(res.data);
    } catch (err) {
      onResponse(err.response?.data || err.message);
    }
  };

  return (
    <div className="panel">
      <h3>🔍 Browse Secrets</h3>
      <button onClick={handleRandom}>Random Secret</button>
      <div>
        <input
          type="number"
          value={page}
          onChange={(e) => setPage(e.target.value)}
          placeholder="Page"
        />
        <button onClick={handleAll}>All Secrets (page)</button>
      </div>
      <div>
        <input
          type="number"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          placeholder="Min score"
        />
        <button onClick={handleFilter}>Filter by Score</button>
      </div>
      <button onClick={handleMySecrets}>My Secrets</button>
      <div>
        <input
          value={secretId}
          onChange={(e) => setSecretId(e.target.value)}
          placeholder="Secret ID"
        />
        <button onClick={handleGetById}>Get Secret by ID</button>
      </div>
    </div>
  );
};

export default BrowserPanel;