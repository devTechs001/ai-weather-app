// Storage Constants
const STORAGE_KEYS = {
  USER: {
    PREFERENCES: 'user_preferences',
    FAVORITES: 'weather_favorites',
    TOKEN: 'auth_token',
    USER_INFO: 'user_info',
    THEME: 'theme_preference',
    UNITS: 'temperature_units'
  },
  WEATHER: {
    CURRENT: 'current_weather_',
    FORECAST: 'forecast_',
    AIR_QUALITY: 'air_quality_',
    RECENT_SEARCHES: 'recent_searches',
    LAST_UPDATE: 'last_update_'
  },
  APP: {
    INSTALL_PROMPT: 'install_prompt_dismissed',
    AI_CHAT_HISTORY: 'ai_chat_history',
    NOTIFICATIONS: 'notifications_enabled'
  }
};

const STORAGE_TYPES = {
  LOCAL: 'localStorage',
  SESSION: 'sessionStorage',
  INDEXEDDB: 'indexedDB'
};

const CACHE_CONFIG = {
  TTL: {
    WEATHER_DATA: 10 * 60 * 1000, // 10 minutes
    FORECAST_DATA: 30 * 60 * 1000, // 30 minutes
    AIR_QUALITY: 60 * 60 * 1000,   // 1 hour
    LOCATION_DATA: 5 * 60 * 1000   // 5 minutes
  },
  MAX_SIZE: {
    RECENT_SEARCHES: 10,
    FAVORITE_LOCATIONS: 50
  }
};

export {
  STORAGE_KEYS,
  STORAGE_TYPES,
  CACHE_CONFIG
};