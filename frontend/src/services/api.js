import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const { token } = JSON.parse(userInfo);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
  }
  return config;
});

export const syncGitHub = async () => {
  const res = await api.post('/github/sync');
  return res.data;
};

export const getStats = async () => {
  const res = await api.get('/github/stats');
  return res.data;
};

export const getRoadmap = async () => {
  const res = await api.get('/features/roadmap');
  return res.data;
};

export const getProfileInfo = async () => (await api.get('/profile')).data;
export const getAnalysisData = async () => (await api.get('/analysis')).data;
export const getScoreData = async () => (await api.get('/score')).data;
export const getTrendsList = async () => (await api.get('/trends')).data;
