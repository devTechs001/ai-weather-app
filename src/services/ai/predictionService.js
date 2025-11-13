// Prediction Service
import apiClient from '../api/apiClient';

const predictionService = {
  getPredictions: async (location, days = 7) => {
    try {
      const response = await apiClient.get(`/ai/predictions/${location}`, {
        params: { days }
      });
      return response.data;
    } catch (error) {
      console.error('Error getting predictions:', error);
      throw error;
    }
  },

  getDetailedPrediction: async (location, date) => {
    try {
      const response = await apiClient.get(`/ai/predictions/${location}/${date}`);
      return response.data;
    } catch (error) {
      console.error('Error getting detailed prediction:', error);
      throw error;
    }
  },

  comparePredictions: async (location1, location2, days = 7) => {
    try {
      const response = await apiClient.post('/ai/predictions/compare', {
        location1,
        location2,
        days
      });
      return response.data;
    } catch (error) {
      console.error('Error comparing predictions:', error);
      throw error;
    }
  }
};

export default predictionService;