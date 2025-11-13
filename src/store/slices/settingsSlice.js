// Settings Slice
import { createSlice } from '@reduxjs/toolkit';

const settingsSlice = createSlice({
  name: 'settings',
  initialState: {
    theme: 'auto', // 'light', 'dark', 'auto'
    temperatureUnit: 'celsius', // 'celsius', 'fahrenheit'
    windSpeedUnit: 'km/h', // 'km/h', 'mph', 'm/s'
    language: 'en',
    notifications: {
      enabled: true,
      weatherAlerts: true,
      severeWeather: true
    },
    privacy: {
      locationSharing: true,
      dataSharing: false
    },
    loading: false,
    error: null
  },
  reducers: {
    updateSettings: (state, action) => {
      return { ...state, ...action.payload };
    },
    updateTheme: (state, action) => {
      state.theme = action.payload;
    },
    updateUnits: (state, action) => {
      const { temperatureUnit, windSpeedUnit } = action.payload;
      if (temperatureUnit) state.temperatureUnit = temperatureUnit;
      if (windSpeedUnit) state.windSpeedUnit = windSpeedUnit;
    },
    updateLanguage: (state, action) => {
      state.language = action.payload;
    },
    updateNotifications: (state, action) => {
      state.notifications = { ...state.notifications, ...action.payload };
    },
    updatePrivacy: (state, action) => {
      state.privacy = { ...state.privacy, ...action.payload };
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    }
  }
});

export const { 
  updateSettings,
  updateTheme,
  updateUnits,
  updateLanguage,
  updateNotifications,
  updatePrivacy,
  setLoading,
  setError
} = settingsSlice.actions;
export default settingsSlice.reducer;