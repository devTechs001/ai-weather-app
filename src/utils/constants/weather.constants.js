// Weather Constants
const WEATHER_CONDITIONS = {
  CLEAR: 'clear',
  CLOUDS: 'clouds',
  RAIN: 'rain',
  DRIZZLE: 'drizzle',
  THUNDERSTORM: 'thunderstorm',
  SNOW: 'snow',
  MIST: 'mist',
  FOG: 'fog',
  HAZE: 'haze'
};

const TEMPERATURE_UNITS = {
  CELSIUS: 'celsius',
  FAHRENHEIT: 'fahrenheit',
  KELVIN: 'kelvin'
};

const WIND_DIRECTIONS = [
  'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
  'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'
];

const WEATHER_ICONS = {
  '01d': '☀️', // Clear sky (day)
  '01n': '🌙', // Clear sky (night)
  '02d': '⛅', // Few clouds (day)
  '02n': '⛅', // Few clouds (night)
  '03d': '☁️', // Scattered clouds
  '03n': '☁️', // Scattered clouds
  '04d': '☁️', // Broken clouds
  '04n': '☁️', // Broken clouds
  '09d': '🌧️', // Shower rain
  '09n': '🌧️', // Shower rain
  '10d': '🌦️', // Rain (day)
  '10n': '🌧️', // Rain (night)
  '11d': '⛈️', // Thunderstorm
  '11n': '⛈️', // Thunderstorm
  '13d': '❄️', // Snow
  '13n': '❄️', // Snow
  '50d': '🌫️', // Mist
  '50n': '🌫️'  // Mist
};

const API_CONSTANTS = {
  BASE_URL: 'https://api.openweathermap.org/data/2.5',
  FORECAST_INTERVAL: 3600000, // 1 hour in milliseconds
  POLLING_INTERVAL: 600000,   // 10 minutes in milliseconds
  TIMEOUT: 10000              // 10 seconds
};

const STORAGE_CONSTANTS = {
  FAVORITE_LOCATIONS: 'weather_favorites',
  USER_PREFERENCES: 'user_preferences',
  RECENT_SEARCHES: 'recent_searches',
  WEATHER_CACHE: 'weather_cache'
};

export {
  WEATHER_CONDITIONS,
  TEMPERATURE_UNITS,
  WIND_DIRECTIONS,
  WEATHER_ICONS,
  API_CONSTANTS,
  STORAGE_CONSTANTS
};