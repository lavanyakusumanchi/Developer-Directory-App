import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getDevelopers = async () => {
  try {
    const response = await api.get('/developers');
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addDeveloper = async (developerData) => {
  try {
    const response = await api.post('/developers', developerData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.message || 'Failed to add developer');
    }
    throw error;
  }
};

