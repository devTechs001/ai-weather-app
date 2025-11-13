// Input Validators
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const isValidPassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

const isValidLocationName = (name) => {
  return typeof name === 'string' && name.trim().length >= 2 && name.trim().length <= 100;
};

const isValidTemperatureUnit = (unit) => {
  return ['celsius', 'fahrenheit', 'kelvin'].includes(unit.toLowerCase());
};

const isValidWindSpeed = (speed) => {
  return typeof speed === 'number' && speed >= 0 && speed <= 500; // Max 500 km/h
};

const isValidHumidity = (humidity) => {
  return typeof humidity === 'number' && humidity >= 0 && humidity <= 100;
};

const isValidPressure = (pressure) => {
  return typeof pressure === 'number' && pressure >= 800 && pressure <= 1100; // hPa range
};

const isValidCoordinates = (lat, lon) => {
  return (
    typeof lat === 'number' && 
    typeof lon === 'number' && 
    lat >= -90 && 
    lat <= 90 && 
    lon >= -180 && 
    lon <= 180
  );
};

export {
  isValidEmail,
  isValidPassword,
  isValidLocationName,
  isValidTemperatureUnit,
  isValidWindSpeed,
  isValidHumidity,
  isValidPressure,
  isValidCoordinates
};