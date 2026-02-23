import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const generatePlan = async (data) => {
  const response = await apiClient.post('/generate-plan', data);
  return response.data;
};

export const fetchLogs = async () => {
  const response = await apiClient.get('/logs');
  return response.data;
};

export default apiClient;
