// Chat Service
import apiClient from '../api/apiClient';

const chatService = {
  sendMessage: async (message, context = {}) => {
    try {
      const response = await apiClient.post('/ai/chat', { 
        message, 
        context 
      });
      return response.data;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  },

  getHistory: async (userId) => {
    try {
      const response = await apiClient.get(`/ai/chat/history/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error getting chat history:', error);
      throw error;
    }
  },

  clearHistory: async (userId) => {
    try {
      const response = await apiClient.delete(`/ai/chat/history/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error clearing chat history:', error);
      throw error;
    }
  }
};

export default chatService;