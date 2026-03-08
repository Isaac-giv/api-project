import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthPanel from '../components/AuthPanel';
import BrowserPanel from '../components/BrowserPanel';
import ManagerPanel from '../components/ManagerPanel';
import ResponseViewer from '../components/ResponseViewer';

const Dashboard = () => {
  const { logout, username, apiKey, token } = useAuth();
  const [apiResponse, setApiResponse] = useState(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard">
      <header>
        <h1>🔐 Secrets API Dashboard</h1>
        <div>
          <span>Logged in as: <strong>{username}</strong></span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>
      <div className="credentials-display">
        <p>API Key: {apiKey || 'Not generated'}</p>
        <p>Bearer Token: {token || 'Not obtained'}</p>
      </div>
      <AuthPanel onResponse={setApiResponse} />
      <BrowserPanel onResponse={setApiResponse} />
      <ManagerPanel onResponse={setApiResponse} />
      <ResponseViewer response={apiResponse} />
    </div>
  );
};

export default Dashboard;