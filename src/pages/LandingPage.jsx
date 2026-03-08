import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';

const LandingPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [message, setMessage] = useState('');
  const { setUsername, setPassword, setToken, setApiKey } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      if (isLogin) {
        // Login: get token
        const tokenRes = await api.getAuthToken(formData.username, formData.password);
        setToken(tokenRes.data.token);
        // Optionally get API key as well
        try {
          const apiKeyRes = await api.generateApiKey(formData.username, formData.password);
          setApiKey(apiKeyRes.data.apiKey);
        } catch (err) {
          // API key might already exist; ignore
        }
        setUsername(formData.username);
        setPassword(formData.password);
        navigate('/dashboard');
      } else {
        // Register
        await api.register(formData.username, formData.password);
        setMessage('Registration successful! Please log in.');
        setIsLogin(true);
        setFormData({ username: '', password: '' });
      }
    } catch (err) {
      setMessage(err.response?.data?.error || err.message || 'An error occurred');
    }
  };

  return (
    <div className="landing-container">
      <div className="landing-box">
        <h1>🔐 Secrets API</h1>
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
        </form>
        {message && <p className="message">{message}</p>}
        <p>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button className="link-btn" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Register' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default LandingPage;