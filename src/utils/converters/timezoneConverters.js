// Timezone Converters
const convertUnixTimestampToTimezone = (timestamp, timezone) => {
  const date = new Date(timestamp * 1000);
  return new Date(date.toLocaleString('en-US', { timeZone: timezone }));
};

const getTimezoneOffset = (timezone) => {
  const date = new Date();
  const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
  const targetTime = new Date(utc + (getTimezoneOffsetByName(timezone) * 3600000));
  return targetTime;
};

const getTimezoneOffsetByName = (tzName) => {
  // This is a simplified implementation
  // In a real app, you'd use a library like moment-timezone or date-fns-tz
  const offsets = {
    'UTC': 0,
    'GMT': 0,
    'EST': -5,
    'PST': -8,
    'CST': -6,
    'MST': -7,
    'PST': -8,
    'CET': 1,
    'EET': 2,
    'IST': 5.5,
    'JST': 9,
    'AEST': 10
  };
  
  return offsets[tzName] || 0;
};

const convertTimezone = (date, fromTz, toTz) => {
  // This is a simplified implementation
  // In a real app, you'd use a proper timezone conversion library
  const fromOffset = getTimezoneOffsetByName(fromTz);
  const toOffset = getTimezoneOffsetByName(toTz);
  const offsetDiff = toOffset - fromOffset;
  
  const result = new Date(date);
  result.setHours(result.getHours() + offsetDiff);
  return result;
};

const formatTimeInTimezone = (date, timezone, format = 'HH:mm') => {
  const options = {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: format.includes('h')
  };
  
  if (format.includes('date')) {
    options.year = 'numeric';
    options.month = '2-digit';
    options.day = '2-digit';
  }
  
  return date.toLocaleString('en-US', options);
};

export {
  convertUnixTimestampToTimezone,
  getTimezoneOffset,
  getTimezoneOffsetByName,
  convertTimezone,
  formatTimeInTimezone
};