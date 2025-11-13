// Air Quality API Service
import axios from 'axios';

const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const airQualityAPI = {
  getAirQuality: async (lat, lon) => {
    const response = await axios.get(`${BASE_URL}/air_pollution`, {
      params: {
        lat,
        lon,
        appid: API_KEY
      }
    });
    
    // Format the response to extract relevant air quality data
    const data = response.data;
    return {
      coord: data.coord,
      list: data.list.map(item => ({
        dt: item.dt,
        main: {
          aqi: item.main.aqi
        },
        components: item.components
      }))
    };
  },

  getForecast: async (lat, lon) => {
    const response = await axios.get(`${BASE_URL}/air_pollution/forecast`, {
      params: {
        lat,
        lon,
        appid: API_KEY
      }
    });
    return response.data;
  }
};

export default airQualityAPI;