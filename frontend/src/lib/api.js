import axios from 'axios';

const normalizeBaseUrl = (value) => {
  const trimmed = (value || '').trim();
  if (!trimmed) return '';
  return trimmed.replace(/\/+$/, '');
};

const BACKEND_URL = normalizeBaseUrl(process.env.REACT_APP_BACKEND_URL);
export const API = BACKEND_URL ? `${BACKEND_URL}/api` : '/api';

export const api = axios.create({
  baseURL: API,
  headers: { 'Content-Type': 'application/json' },
});

const unwrap = (request) => request.then((response) => response.data);

export const createSearch = (payload) => unwrap(api.post('/searches', payload));
export const listSearches = () => unwrap(api.get('/searches'));
export const getSearch = (id) => unwrap(api.get(`/searches/${id}`));
export const deleteSearch = (id) => unwrap(api.delete(`/searches/${id}`));
export const getLead = (id) => unwrap(api.get(`/leads/${id}`));
export const generateMessage = (id, channel = 'email') =>
  unwrap(api.get(`/leads/${id}/message`, { params: { channel } }));
