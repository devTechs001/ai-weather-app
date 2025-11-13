// Weather Helpers
const getWeatherIcon = (condition, isDaytime = true) => {
  if (!condition) return '❓';
  
  const conditionMap = {
    'clear sky': isDaytime ? '☀️' : '🌙',
    'few clouds': isDaytime ? '⛅' : '⛅',
    'scattered clouds': '☁️',
    'broken clouds': '☁️',
    'shower rain': '🌦️',
    'rain': '🌧️',
    'thunderstorm': '⛈️',
    'snow': '❄️',
    'mist': '🌫️',
    'smoke': '🌫️',
    'haze': '🌫️',
    'dust': '🌫️',
    'fog': '🌫️',
    'sand': '🌫️',
    'ash': '🌫️',
    'squalls': '💨',
    'tornado': '🌪️'
  };
  
  return conditionMap[condition.toLowerCase()] || '❓';
};

const getWeatherColor = (condition) => {
  if (!condition) return '#ffffff';
  
  const colorMap = {
    'clear sky': '#FFD700',      // Gold
    'few clouds': '#87CEEB',     // Sky blue
    'scattered clouds': '#B0C4DE', // Light steel blue
    'broken clouds': '#708090',  // Slate gray
    'shower rain': '#4682B4',   // Steel blue
    'rain': '#4169E1',          // Royal blue
    'thunderstorm': '#191970',  // Midnight blue
    'snow': '#F0F8FF',          // Alice blue
    'mist': '#E6E6FA',          // Lavender
    'fog': '#DCDCDC'            // Gainsboro
  };
  
  return colorMap[condition.toLowerCase()] || '#ffffff';
};

const getFeelsLikeTemperature = (temp, humidity, windSpeed) => {
  // Simplified calculation - in a real app, use a more accurate formula
  if (temp > 25 && humidity > 70) {
    // Heat index calculation (simplified)
    return temp + (humidity / 10);
  } else if (temp < 10 && windSpeed > 5) {
    // Wind chill calculation (simplified)
    return temp - (windSpeed * 1.5);
  }
  return temp;
};

const getUVIndexRisk = (uvIndex) => {
  if (uvIndex <= 2) return { level: 'Low', color: '#4CAF50' };
  if (uvIndex <= 5) return { level: 'Moderate', color: '#FFC107' };
  if (uvIndex <= 7) return { level: 'High', color: '#FF9800' };
  if (uvIndex <= 10) return { level: 'Very High', color: '#F44336' };
  return { level: 'Extreme', color: '#9C27B0' };
};

const getAirQualityDescription = (aqi) => {
  if (aqi <= 50) return { level: 'Good', description: 'Air quality is satisfactory' };
  if (aqi <= 100) return { level: 'Moderate', description: 'Acceptable quality, some pollutants a concern' };
  if (aqi <= 150) return { level: 'Unhealthy for Sensitive Groups', description: 'Sensitive groups should limit prolonged exertion' };
  if (aqi <= 200) return { level: 'Unhealthy', description: 'General population should limit prolonged exertion' };
  if (aqi <= 300) return { level: 'Very Unhealthy', description: 'Health alert: everyone may experience health effects' };
  return { level: 'Hazardous', description: 'Health warnings of emergency conditions' };
};

export {
  getWeatherIcon,
  getWeatherColor,
  getFeelsLikeTemperature,
  getUVIndexRisk,
  getAirQualityDescription
};