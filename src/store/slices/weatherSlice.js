// Weather Slice
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for fetching weather
export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (location, { rejectWithValue }) => {
    try {
      // In a real app, this would call an API
      // const response = await weatherAPI.getCurrentWeather(location);
      // return response.data;
      
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      return {
        location,
        temperature: 22,
        description: 'Sunny',
        humidity: 65,
        windSpeed: 12
      };
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    data: null,
    loading: false,
    error: null,
    lastUpdated: null
  },
  reducers: {
    setWeather: (state, action) => {
      state.data = action.payload;
      state.lastUpdated = new Date().toISOString();
    },
    clearWeather: (state) => {
      state.data = null;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setWeather, clearWeather } = weatherSlice.actions;
export default weatherSlice.reducer;