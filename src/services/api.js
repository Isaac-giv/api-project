import axios from 'axios';

const BASE_URL = '/api';

const basicAuth = (username, password) => ({
  auth: { username, password }
});

const bearerAuth = (token) => ({
  headers: { Authorization: `Bearer ${token}` }
});

export const register = (username, password) =>
  axios.post(`${BASE_URL}/register`, { username, password });

export const randomSecret = () =>
  axios.get(`${BASE_URL}/random`);

export const generateApiKey = (username, password) =>
  axios.get(`${BASE_URL}/generate-api-key`, basicAuth(username, password));

export const filterSecrets = (apiKey, score) =>
  axios.get(`${BASE_URL}/filter`, { params: { apiKey, score } });

export const getAuthToken = (username, password) =>
  axios.post(`${BASE_URL}/get-auth-token`, { username, password });

export const getAllSecrets = (username, password, page = 1) =>
  axios.get(`${BASE_URL}/all`, { params: { page }, ...basicAuth(username, password) });

export const getUserSecrets = (token) =>
  axios.get(`${BASE_URL}/user-secrets`, bearerAuth(token));

export const getSecretById = (token, id) =>
  axios.get(`${BASE_URL}/secrets/${id}`, bearerAuth(token));

export const postSecret = (token, secret, score) =>
  axios.post(`${BASE_URL}/secrets`, { secret, score }, bearerAuth(token));

export const putSecret = (token, id, secret, score) =>
  axios.put(`${BASE_URL}/secrets/${id}`, { secret, score }, bearerAuth(token));

export const patchSecret = (token, id, updates) =>
  axios.patch(`${BASE_URL}/secrets/${id}`, updates, bearerAuth(token));

export const deleteSecret = (token, id) =>
  axios.delete(`${BASE_URL}/secrets/${id}`, bearerAuth(token));