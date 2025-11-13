// Unit Converters
const convertTemperature = (temp, fromUnit, toUnit) => {
  if (fromUnit === toUnit) return temp;
  
  // Convert to Celsius first
  let celsius;
  switch (fromUnit) {
    case 'fahrenheit':
      celsius = (temp - 32) * 5/9;
      break;
    case 'kelvin':
      celsius = temp - 273.15;
      break;
    case 'celsius':
    default:
      celsius = temp;
  }
  
  // Convert from Celsius to target unit
  switch (toUnit) {
    case 'fahrenheit':
      return celsius * 9/5 + 32;
    case 'kelvin':
      return celsius + 273.15;
    case 'celsius':
    default:
      return celsius;
  }
};

const convertDistance = (distance, fromUnit, toUnit) => {
  if (fromUnit === toUnit) return distance;
  
  // Convert to meters first
  let meters;
  switch (fromUnit) {
    case 'kilometers':
      meters = distance * 1000;
      break;
    case 'miles':
      meters = distance * 1609.34;
      break;
    case 'feet':
      meters = distance * 0.3048;
      break;
    case 'meters':
    default:
      meters = distance;
  }
  
  // Convert from meters to target unit
  switch (toUnit) {
    case 'kilometers':
      return meters / 1000;
    case 'miles':
      return meters / 1609.34;
    case 'feet':
      return meters / 0.3048;
    case 'meters':
    default:
      return meters;
  }
};

const convertSpeed = (speed, fromUnit, toUnit) => {
  if (fromUnit === toUnit) return speed;
  
  // Convert to m/s first
  let metersPerSecond;
  switch (fromUnit) {
    case 'km/h':
      metersPerSecond = speed / 3.6;
      break;
    case 'mph':
      metersPerSecond = speed / 2.237;
      break;
    case 'knots':
      metersPerSecond = speed / 1.944;
      break;
    case 'm/s':
    default:
      metersPerSecond = speed;
  }
  
  // Convert from m/s to target unit
  switch (toUnit) {
    case 'km/h':
      return metersPerSecond * 3.6;
    case 'mph':
      return metersPerSecond * 2.237;
    case 'knots':
      return metersPerSecond * 1.944;
    case 'm/s':
    default:
      return metersPerSecond;
  }
};

const convertPressure = (pressure, fromUnit, toUnit) => {
  if (fromUnit === toUnit) return pressure;
  
  // Convert to hPa first
  let hpa;
  switch (fromUnit) {
    case 'mmHg':
      hpa = pressure * 1.33322;
      break;
    case 'inHg':
      hpa = pressure * 33.8639;
      break;
    case 'atm':
      hpa = pressure * 1013.25;
      break;
    case 'hPa':
    default:
      hpa = pressure;
  }
  
  // Convert from hPa to target unit
  switch (toUnit) {
    case 'mmHg':
      return hpa / 1.33322;
    case 'inHg':
      return hpa / 33.8639;
    case 'atm':
      return hpa / 1013.25;
    case 'hPa':
    default:
      return hpa;
  }
};

const convertWeight = (weight, fromUnit, toUnit) => {
  if (fromUnit === toUnit) return weight;
  
  // Convert to grams first
  let grams;
  switch (fromUnit) {
    case 'kilograms':
      grams = weight * 1000;
      break;
    case 'pounds':
      grams = weight * 453.592;
      break;
    case 'ounces':
      grams = weight * 28.3495;
      break;
    case 'grams':
    default:
      grams = weight;
  }
  
  // Convert from grams to target unit
  switch (toUnit) {
    case 'kilograms':
      return grams / 1000;
    case 'pounds':
      return grams / 453.592;
    case 'ounces':
      return grams / 28.3495;
    case 'grams':
    default:
      return grams;
  }
};

export {
  convertTemperature,
  convertDistance,
  convertSpeed,
  convertPressure,
  convertWeight
};