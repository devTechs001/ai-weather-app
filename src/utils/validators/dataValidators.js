// Data Validators
const isValidWeatherData = (data) => {
  if (!data) return false;
  
  return (
    typeof data === 'object' &&
    'location' in data &&
    'temperature' in data &&
    'description' in data &&
    typeof data.location === 'string' &&
    typeof data.temperature === 'number' &&
    typeof data.description === 'string'
  );
};

const isValidForecastData = (data) => {
  if (!Array.isArray(data)) return false;
  
  return data.every(forecast => 
    forecast &&
    typeof forecast === 'object' &&
    'date' in forecast &&
    'temperature' in forecast &&
    'condition' in forecast
  );
};

const isValidAirQualityData = (data) => {
  if (!data) return false;
  
  return (
    typeof data === 'object' &&
    'aqi' in data &&
    'pollutants' in data &&
    typeof data.aqi === 'number' &&
    typeof data.pollutants === 'object'
  );
};

const isValidUserData = (data) => {
  if (!data) return false;
  
  return (
    typeof data === 'object' &&
    'email' in data
  );
};

const isValidLocationData = (data) => {
  if (!data) return false;
  
  return (
    typeof data === 'object' &&
    'name' in data &&
    'lat' in data &&
    'lon' in data
  );
};

const isObjectEmpty = (obj) => {
  return obj && Object.keys(obj).length === 0 && obj.constructor === Object;
};

const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch (e) {
    return false;
  }
};

export {
  isValidWeatherData,
  isValidForecastData,
  isValidAirQualityData,
  isValidUserData,
  isValidLocationData,
  isObjectEmpty,
  isValidUrl
};