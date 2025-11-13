const axios = require('axios');
const cacheService = require('../services/cache/cache.service');
const logger = require('../utils/logger');

const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const getCurrentWeather = async (location) => {
  try {
    // Check cache first
    const cachedData = await cacheService.get(`weather:${location}`);
    if (cachedData) {
      return cachedData;
    }

    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: location,
        appid: API_KEY,
        units: 'metric'
      }
    });

    const weatherData = {
      location: response.data.name,
      temperature: response.data.main.temp,
      feels_like: response.data.main.feels_like,
      humidity: response.data.main.humidity,
      pressure: response.data.main.pressure,
      description: response.data.weather[0].description,
      wind_speed: response.data.wind.speed,
      visibility: response.data.visibility,
      timestamp: new Date().toISOString()
    };

    // Cache the data for 10 minutes
    await cacheService.set(`weather:${location}`, weatherData, 600);

    return weatherData;
  } catch (error) {
    logger.error('Error fetching current weather:', error.message);
    throw new Error('Could not fetch current weather data');
  }
};

const getForecast = async (location, days = 5) => {
  try {
    // Check cache first
    const cachedData = await cacheService.get(`forecast:${location}:${days}`);
    if (cachedData) {
      return cachedData;
    }

    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: location,
        appid: API_KEY,
        units: 'metric'
      }
    });

    // Process forecast data to return only the requested number of days
    const forecastList = response.data.list;
    const dailyForecasts = [];

    // Group forecasts by day
    const groupedByDay = {};
    forecastList.forEach(forecast => {
      const date = forecast.dt_txt.split(' ')[0];
      if (!groupedByDay[date]) {
        groupedByDay[date] = [];
      }
      groupedByDay[date].push(forecast);
    });

    // Get first 5 days of forecasts
    const dates = Object.keys(groupedByDay).slice(0, days);
    dates.forEach(date => {
      const dayForecasts = groupedByDay[date];
      const temps = dayForecasts.map(f => f.main.temp);
      const minTemp = Math.min(...temps);
      const maxTemp = Math.max(...temps);
      
      dailyForecasts.push({
        date,
        min_temp: minTemp,
        max_temp: maxTemp,
        description: dayForecasts[0].weather[0].description,
        humidity: dayForecasts[0].main.humidity,
        wind_speed: dayForecasts[0].wind.speed
      });
    });

    // Cache the data for 30 minutes
    await cacheService.set(`forecast:${location}:${days}`, dailyForecasts, 1800);

    return dailyForecasts;
  } catch (error) {
    logger.error('Error fetching forecast:', error.message);
    throw new Error('Could not fetch forecast data');
  }
};

const getWeatherHistory = async (location, userId) => {
  // This would normally fetch from a database
  // For now, returning mock data
  return {
    location,
    userId,
    history: [
      { date: '2023-05-01', temp: 22, condition: 'Sunny' },
      { date: '2023-05-02', temp: 19, condition: 'Cloudy' },
      { date: '2023-05-03', temp: 24, condition: 'Sunny' }
    ]
  };
};

const getAirQuality = async (location) => {
  try {
    // For now, we'll use a separate API for air quality or mock data
    // In a real implementation, we would use OpenWeatherMap's air pollution API
    return {
      location,
      aqi: 42, // Air Quality Index
      pollutants: {
        co: 250.78,
        no2: 15.3,
        o3: 89.4,
        pm2_5: 12.8,
        pm10: 22.1,
        so2: 3.2
      },
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    logger.error('Error fetching air quality:', error.message);
    throw new Error('Could not fetch air quality data');
  }
};

module.exports = {
  getCurrentWeather,
  getForecast,
  getWeatherHistory,
  getAirQuality
};