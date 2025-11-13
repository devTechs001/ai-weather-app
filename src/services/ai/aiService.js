// AI Service
import apiClient from './apiClient';

const aiService = {
  analyzeWeather: async (weatherData) => {
    try {
      const response = await apiClient.post('/ai/analyze', { weatherData });
      return response.data;
    } catch (error) {
      console.error('Error analyzing weather:', error);
      throw error;
    }
  },

  getInsights: async (location) => {
    try {
      const response = await apiClient.get(`/ai/insights/${location}`);
      return response.data;
    } catch (error) {
      console.error('Error getting insights:', error);
      throw error;
    }
  },

  predictWeather: async (location, days = 7) => {
    try {
      const response = await apiClient.get(`/ai/predict/${location}`, { 
        params: { days } 
      });
      return response.data;
    } catch (error) {
      console.error('Error predicting weather:', error);
      throw error;
    }
  }
};

export default aiService;