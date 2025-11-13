// API Constants
const API_CONFIG = {
  OPENWEATHER: {
    BASE_URL: 'https://api.openweathermap.org/data/2.5',
    GEO_URL: 'https://api.openweathermap.org/geo/1.0',
    POLLUTION_URL: 'https://api.openweathermap.org/data/2.5/air_pollution'
  },
  AI_SERVICE: {
    BASE_URL: process.env.REACT_APP_AI_API_BASE_URL || 'http://localhost:5000/api/v1/ai'
  },
  TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000 // 1 second
};

const API_ENDPOINTS = {
  WEATHER: {
    CURRENT: '/weather',
    FORECAST: '/forecast',
    POLLUTION: '/air_pollution',
    POLLUTION_FORECAST: '/air_pollution/forecast',
    GEONAMES: '/direct',
    REVERSE_GEO: '/reverse'
  },
  AI: {
    ANALYZE: '/analyze',
    INSIGHTS: '/insights',
    CHAT: '/chat',
    PREDICTIONS: '/predictions'
  }
};

const API_PARAMS = {
  DEFAULT_UNITS: 'metric',
  DEFAULT_LANG: 'en',
  FORECAST_COUNT: 40 // 5 days * 8 3-hour intervals
};

export {
  API_CONFIG,
  API_ENDPOINTS,
  API_PARAMS
};