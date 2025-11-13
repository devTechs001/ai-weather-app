// App Configuration
const config = {
  app: {
    name: 'AI Weather App',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    port: process.env.PORT || 3000,
  },
  api: {
    baseUrl: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
    timeout: 10000,
  },
  weather: {
    defaultLocation: 'New York',
    units: 'metric', // 'metric', 'imperial', 'kelvin'
    refreshInterval: 300000, // 5 minutes in milliseconds
  },
  ai: {
    enabled: true,
    provider: process.env.REACT_APP_AI_PROVIDER || 'openai',
    maxSuggestions: 5,
  },
  pwa: {
    enabled: true,
    cacheName: 'weather-app-v1',
    staticAssets: [
      '/',
      '/index.html',
      '/static/js/bundle.js',
      '/static/css/main.css'
    ],
  },
  theme: {
    default: 'auto', // 'light', 'dark', 'auto'
    animations: true,
  }
};

export default config;