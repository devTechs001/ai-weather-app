// Number Formatters
const formatPercentage = (value, decimals = 0) => {
  return `${value.toFixed(decimals)}%`;
};

const formatNumber = (num, decimals = 0) => {
  return num.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
};

const formatDecimal = (num, decimals = 2) => {
  return num.toFixed(decimals);
};

const formatOrdinal = (num) => {
  const suffixes = ['th', 'st', 'nd', 'rd'];
  const remainder = num % 100;
  return num + (suffixes[(remainder - 20) % 10] || suffixes[remainder] || suffixes[0]);
};

const clamp = (value, min, max) => {
  return Math.min(Math.max(value, min), max);
};

const roundTo = (value, precision = 1) => {
  const multiplier = Math.pow(10, precision);
  return Math.round(value * multiplier) / multiplier;
};

const isNumeric = (value) => {
  return !isNaN(parseFloat(value)) && isFinite(value);
};

export {
  formatPercentage,
  formatNumber,
  formatDecimal,
  formatOrdinal,
  clamp,
  roundTo,
  isNumeric
};