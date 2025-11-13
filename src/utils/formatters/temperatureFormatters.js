// Temperature Formatters
const convertTemperature = (temp, fromUnit = 'celsius', toUnit = 'celsius') => {
  if (fromUnit === toUnit) return temp;
  
  switch (fromUnit) {
    case 'celsius':
      if (toUnit === 'fahrenheit') return (temp * 9/5) + 32;
      if (toUnit === 'kelvin') return temp + 273.15;
      break;
    case 'fahrenheit':
      if (toUnit === 'celsius') return (temp - 32) * 5/9;
      if (toUnit === 'kelvin') return (temp - 32) * 5/9 + 273.15;
      break;
    case 'kelvin':
      if (toUnit === 'celsius') return temp - 273.15;
      if (toUnit === 'fahrenheit') return (temp - 273.15) * 9/5 + 32;
      break;
  }
  
  return temp;
};

const formatTemperature = (temp, unit = 'celsius', includeUnit = true) => {
  const roundedTemp = Math.round(temp);
  return includeUnit ? `${roundedTemp}°${unit.charAt(0).toUpperCase()}` : `${roundedTemp}°`;
};

const formatTemperatureRange = (min, max, unit = 'celsius') => {
  return `${formatTemperature(min, unit, false)}° - ${formatTemperature(max, unit, false)}°`;
};

const getTemperatureColor = (temp, unit = 'celsius') => {
  // Convert to Celsius for consistent color mapping
  const celsiusTemp = unit === 'celsius' ? temp : convertTemperature(temp, unit, 'celsius');
  
  if (celsiusTemp < 0) return '#78c7ff'; // Very cold (blue)
  if (celsiusTemp < 10) return '#a0ddff'; // Cold (light blue)
  if (celsiusTemp < 20) return '#ffd86e'; // Cool (yellow)
  if (celsiusTemp < 30) return '#ffaa4c'; // Warm (orange)
  return '#ff7878'; // Hot (red)
};

export {
  convertTemperature,
  formatTemperature,
  formatTemperatureRange,
  getTemperatureColor
};