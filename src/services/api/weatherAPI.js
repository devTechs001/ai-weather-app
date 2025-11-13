// Weather API Service
import axios from 'axios';

const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const weatherAPI = {
  getCurrentWeather: async (location, units = 'metric') => {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: location,
        appid: API_KEY,
        units
      }
    });
    return response.data;
  },

  getForecast: async (location, units = 'metric', cnt = 5) => {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: location,
        appid: API_KEY,
        units,
        cnt
      }
    });
    return response.data;
  },

  getAirQuality: async (lat, lon) => {
    const response = await axios.get(`${BASE_URL}/air_pollution`, {
      params: {
        lat,
        lon,
        appid: API_KEY
      }
    });
    return response.data;
  }
};

export default weatherAPI;