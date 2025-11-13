// Cache Manager Service
class CacheManager {
  constructor(ttl = 300000) { // 5 minutes default TTL
    this.cache = new Map();
    this.ttl = ttl;
  }

  set(key, value, ttl = this.ttl) {
    const expiration = Date.now() + ttl;
    this.cache.set(key, { value, expiration });
  }

  get(key) {
    const item = this.cache.get(key);
    
    if (!item) {
      return null;
    }
    
    if (Date.now() > item.expiration) {
      this.cache.delete(key);
      return null;
    }
    
    return item.value;
  }

  has(key) {
    const item = this.cache.get(key);
    
    if (!item) {
      return false;
    }
    
    if (Date.now() > item.expiration) {
      this.cache.delete(key);
      return false;
    }
    
    return true;
  }

  delete(key) {
    return this.cache.delete(key);
  }

  clear() {
    this.cache.clear();
  }

  // Get all keys (excluding expired ones)
  keys() {
    const validKeys = [];
    
    for (const [key, item] of this.cache) {
      if (Date.now() <= item.expiration) {
        validKeys.push(key);
      } else {
        this.cache.delete(key);
      }
    }
    
    return validKeys;
  }

  // Clean up expired entries
  cleanup() {
    for (const [key, item] of this.cache) {
      if (Date.now() > item.expiration) {
        this.cache.delete(key);
      }
    }
  }
}

// Create a global instance
const cacheManager = new CacheManager();

// Predefined cache keys for weather app
const CACHE_KEYS = {
  WEATHER: (location) => `weather_${location}`,
  FORECAST: (location) => `forecast_${location}`,
  AIR_QUALITY: (location) => `air_quality_${location}`,
  LOCATION: (query) => `location_${query}`
};

export { cacheManager as default, CACHE_KEYS };