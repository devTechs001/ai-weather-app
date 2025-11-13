// AI API Service
import axios from 'axios';

const AI_API_BASE_URL = process.env.REACT_APP_AI_API_BASE_URL || 'http://localhost:5000/api/v1/ai';

const aiAPI = {
  getWeatherInsights: async (weatherData) => {
    const response = await axios.post(`${AI_API_BASE_URL}/insights`, {
      weatherData
    });
    return response.data;
  },

  getChatResponse: async (message, context = {}) => {
    const response = await axios.post(`${AI_API_BASE_URL}/chat`, {
      message,
      context
    });
    return response.data;
  },

  getWeatherPredictions: async (location, days = 7) => {
    const response = await axios.get(`${AI_API_BASE_URL}/predictions`, {
      params: {
        location,
        days
      }
    });
    return response.data;
  }
};

export default aiAPI;