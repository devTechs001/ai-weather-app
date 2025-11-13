// User Slice
import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    profile: null,
    favorites: [],
    preferences: {
      temperatureUnit: 'celsius',
      windSpeedUnit: 'km/h',
      notificationsEnabled: true
    },
    loading: false,
    error: null
  },
  reducers: {
    setUserProfile: (state, action) => {
      state.profile = action.payload;
    },
    addFavoriteLocation: (state, action) => {
      if (!state.favorites.some(fav => fav.id === action.payload.id)) {
        state.favorites.push(action.payload);
      }
    },
    removeFavoriteLocation: (state, action) => {
      state.favorites = state.favorites.filter(fav => fav.id !== action.payload);
    },
    updatePreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload };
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
  setUserProfile, 
  addFavoriteLocation, 
  removeFavoriteLocation, 
  updatePreferences,
  setLoading,
  setError 
} = userSlice.actions;
export default userSlice.reducer;