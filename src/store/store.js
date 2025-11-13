// Redux Store
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import weatherReducer from './slices/weatherSlice';
import userReducer from './slices/userSlice';
import settingsReducer from './slices/settingsSlice';
import aiReducer from './slices/aiSlice';
import { apiMiddleware } from './middleware/apiMiddleware';

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
    user: userReducer,
    settings: settingsReducer,
    ai: aiReducer
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware().concat(apiMiddleware.middleware),
  devTools: process.env.NODE_ENV !== 'production'
});

// Enable listeners
setupListeners(store.dispatch);

export default store;