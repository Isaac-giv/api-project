import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';

const ManagerPanel = ({ onResponse }) => {
  const { token } = useAuth();
  const [newSecret, setNewSecret] = useState('');
  const [newScore, setNewScore] = useState(1);
  const [updateId, setUpdateId] = useState('');
  const [updateSecret, setUpdateSecret] = useState('');
  const [updateScore, setUpdateScore] = useState(1);
  const [deleteId, setDeleteId] = useState('');

  const handlePost = async () => {
    if (!token) return onResponse('Please get a token first');
    try {
      const res = await api.postSecret(token, newSecret, newScore);
      onResponse(res.data);
    } catch (err) {
      onResponse(err.response?.data || err.message);
    }
  };

  const handlePut = async () => {
    if (!token) return onResponse('Please get a token first');
    try {
      const res = await api.putSecret(token, updateId, updateSecret, updateScore);
      onResponse(res.data);
    } catch (err) {
      onResponse(err.response?.data || err.message);
    }
  };

  const handlePatch = async () => {
    if (!token) return onResponse('Please get a token first');
    const updates = {};
    if (updateSecret) updates.secret = updateSecret;
    if (updateScore) updates.score = updateScore;
    try {
      const res = await api.patchSecret(token, updateId, updates);
      onResponse(res.data);
    } catch (err) {
      onResponse(err.response?.data || err.message);
    }
  };

  const handleDelete = async () => {
    if (!token) return onResponse('Please get a token first');
    try {
      const res = await api.deleteSecret(token, deleteId);
      onResponse(res.data);
    } catch (err) {
      onResponse(err.response?.data || err.message);
    }
  };

  return (
    <div className="panel">
      <h3>✏️ Manage Your Secrets</h3>
      <div>
        <input
          value={newSecret}
          onChange={(e) => setNewSecret(e.target.value)}
          placeholder="Secret text"
        />
        <input
          type="number"
          value={newScore}
          onChange={(e) => setNewScore(e.target.value)}
          placeholder="Score"
        />
        <button onClick={handlePost}>Post Secret</button>
      </div>
      <hr />
      <div>
        <input
          value={updateId}
          onChange={(e) => setUpdateId(e.target.value)}
          placeholder="Secret ID to update"
        />
        <input
          value={updateSecret}
          onChange={(e) => setUpdateSecret(e.target.value)}
          placeholder="New secret text"
        />
        <input
          type="number"
          value={updateScore}
          onChange={(e) => setUpdateScore(e.target.value)}
          placeholder="New score"
        />
        <button onClick={handlePut}>PUT (full update)</button>
        <button onClick={handlePatch}>PATCH (partial)</button>
      </div>
      <hr />
      <div>
        <input
          value={deleteId}
          onChange={(e) => setDeleteId(e.target.value)}
          placeholder="Secret ID to delete"
        />
        <button onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
};

export default ManagerPanel;