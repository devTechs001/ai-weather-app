const weatherService = require('../services/weather/weatherAPI.service');
const logger = require('../utils/logger');

const getCurrentWeather = async (req, res) => {
  try {
    const { location } = req.query;
    const weatherData = await weatherService.getCurrentWeather(location);
    
    res.status(200).json({
      success: true,
      data: weatherData
    });
  } catch (error) {
    logger.error('Error fetching current weather:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching weather data'
    });
  }
};

const getForecast = async (req, res) => {
  try {
    const { location, days = 5 } = req.query;
    const forecastData = await weatherService.getForecast(location, days);
    
    res.status(200).json({
      success: true,
      data: forecastData
    });
  } catch (error) {
    logger.error('Error fetching forecast:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching forecast data'
    });
  }
};

const getWeatherHistory = async (req, res) => {
  try {
    const { location } = req.params;
    const userId = req.user.id; // from auth middleware
    
    // Implementation would involve fetching from database
    const historyData = await weatherService.getWeatherHistory(location, userId);
    
    res.status(200).json({
      success: true,
      data: historyData
    });
  } catch (error) {
    logger.error('Error fetching weather history:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching weather history'
    });
  }
};

const getAirQuality = async (req, res) => {
  try {
    const { location } = req.params;
    const airQualityData = await weatherService.getAirQuality(location);
    
    res.status(200).json({
      success: true,
      data: airQualityData
    });
  } catch (error) {
    logger.error('Error fetching air quality:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching air quality data'
    });
  }
};

module.exports = {
  getCurrentWeather,
  getForecast,
  getWeatherHistory,
  getAirQuality
};