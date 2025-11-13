// AI Slice
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for getting AI insights
export const fetchAIInsights = createAsyncThunk(
  'ai/fetchAIInsights',
  async (weatherData, { rejectWithValue }) => {
    try {
      // In a real app, this would call an AI API
      // const response = await aiAPI.getInsights(weatherData);
      // return response.data;
      
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 1500));
      return {
        insights: [
          {
            id: 1,
            title: "Weather Pattern Analysis",
            description: "High pressure system bringing stable conditions",
            confidence: 85
          },
          {
            id: 2,
            title: "UV Exposure Risk",
            description: "Moderate UV levels, recommended protection during 10am-4pm",
            confidence: 92
          }
        ],
        recommendations: [
          "Great day for outdoor activities",
          "Remember to reapply sunscreen",
          "Perfect conditions for photography" 
        ]
      };
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const aiSlice = createSlice({
  name: 'ai',
  initialState: {
    insights: [],
    recommendations: [],
    loading: false,
    error: null,
    lastAnalysis: null
  },
  reducers: {
    addInsight: (state, action) => {
      state.insights.push(action.payload);
    },
    clearInsights: (state) => {
      state.insights = [];
      state.recommendations = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAIInsights.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAIInsights.fulfilled, (state, action) => {
        state.loading = false;
        state.insights = action.payload.insights;
        state.recommendations = action.payload.recommendations;
        state.lastAnalysis = new Date().toISOString();
      })
      .addCase(fetchAIInsights.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { addInsight, clearInsights } = aiSlice.actions;
export default aiSlice.reducer;