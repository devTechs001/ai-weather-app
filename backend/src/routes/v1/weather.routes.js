const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weather.controller');
const { authenticateToken } = require('../middleware/auth.middleware');
const { validateWeatherRequest } = require('../validators/weather.validator');

// Get current weather by location
router.get('/current', validateWeatherRequest, weatherController.getCurrentWeather);

// Get weather forecast
router.get('/forecast', validateWeatherRequest, weatherController.getForecast);

// Get weather history
router.get('/history/:location', authenticateToken, weatherController.getWeatherHistory);

// Get air quality data
router.get('/air-quality/:location', weatherController.getAirQuality);

module.exports = router;