// Weather Formatters
import { formatTemperature } from './temperatureFormatters';
import { formatDate } from './dateFormatters';

const formatWeatherCondition = (condition) => {
  if (!condition) return '';
  
  // Convert to proper case
  return condition
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const formatWindSpeed = (speed, unit = 'm/s') => {
  switch (unit) {
    case 'km/h':
      return `${(speed * 3.6).toFixed(1)} km/h`;
    case 'mph':
      return `${(speed * 2.237).toFixed(1)} mph`;
    case 'knots':
      return `${(speed * 1.944).toFixed(1)} knots`;
    default:
      return `${speed.toFixed(1)} m/s`;
  }
};

const formatWindDirection = (degrees) => {
  if (degrees === undefined || degrees === null) return 'Variable';
  
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

const formatPressure = (pressure, unit = 'hPa') => {
  switch (unit) {
    case 'mmHg':
      return `${(pressure * 0.750062).toFixed(2)} mmHg`;
    case 'inHg':
      return `${(pressure * 0.02953).toFixed(2)} inHg`;
    default:
      return `${pressure.toFixed(2)} hPa`;
  }
};

const formatPrecipitation = (mm) => {
  return `${mm.toFixed(1)} mm`;
};

const formatVisibility = (meters) => {
  if (meters < 1000) {
    return `${meters} m`;
  }
  return `${(meters / 1000).toFixed(1)} km`;
};

const formatUVIndex = (index) => {
  if (index < 3) return { level: 'Low', risk: 'Low' };
  if (index < 6) return { level: 'Moderate', risk: 'Moderate' };
  if (index < 8) return { level: 'High', risk: 'High' };
  if (index < 11) return { level: 'Very High', risk: 'Very High' };
  return { level: 'Extreme', risk: 'Extreme' };
};

const formatAirQuality = (aqi) => {
  if (aqi <= 50) return { level: 'Good', color: '#009966' };
  if (aqi <= 100) return { level: 'Moderate', color: '#ffde33' };
  if (aqi <= 150) return { level: 'Unhealthy for Sensitive Groups', color: '#ff9933' };
  if (aqi <= 200) return { level: 'Unhealthy', color: '#cc0033' };
  if (aqi <= 300) return { level: 'Very Unhealthy', color: '#660099' };
  return { level: 'Hazardous', color: '#7e0023' };
};

export {
  formatWeatherCondition,
  formatWindSpeed,
  formatWindDirection,
  formatPressure,
  formatPrecipitation,
  formatVisibility,
  formatUVIndex,
  formatAirQuality
};