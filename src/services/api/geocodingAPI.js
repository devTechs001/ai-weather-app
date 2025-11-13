// Geocoding API Service
import axios from 'axios';

const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/geo/1.0';

const geocodingAPI = {
  getLocation: async (cityName) => {
    const response = await axios.get(`${BASE_URL}/direct`, {
      params: {
        q: cityName,
        limit: 5,
        appid: API_KEY
      }
    });
    return response.data;
  },

  getCoordinates: async (lat, lon) => {
    const response = await axios.get(`${BASE_URL}/reverse`, {
      params: {
        lat,
        lon,
        appid: API_KEY
      }
    });
    return response.data;
  }
};

export default geocodingAPI;