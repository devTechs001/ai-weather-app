// API Middleware
import { createListenerMiddleware } from '@reduxjs/toolkit';

// Create listener middleware instance
export const apiMiddleware = createListenerMiddleware();

// Add listener for weather API calls
apiMiddleware.startListening({
  actionCreator: 'weather/fetchWeather/pending',
  effect: async (action, listenerApi) => {
    console.log('Starting weather fetch:', action.payload);
  }
});

// Add listener for user preference changes
apiMiddleware.startListening({
  actionCreator: 'user/updatePreferences',
  effect: async (action, listenerApi) => {
    // In a real app, this would sync preferences to the server
    console.log('User preferences updated:', action.payload);
  }
});

// Add listener for settings changes
apiMiddleware.startListening({
  actionCreator: 'settings/updateSettings',
  effect: async (action, listenerApi) => {
    // In a real app, this would save settings to the server
    console.log('Settings updated:', action.payload);
  }
});