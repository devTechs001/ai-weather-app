import React from 'react';
import PropTypes from 'prop-types';
import './WeatherIcon.css';

const WeatherIcon = ({ condition, size = 'medium' }) => {
  // Map weather conditions to emojis
  const conditionMap = {
    'clear sky': '☀️',
    'few clouds': '⛅',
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

  const icon = conditionMap[condition.toLowerCase()] || '❓';
  const sizeClass = `weather-icon--${size}`;

  return (
    <div className={`weather-icon ${sizeClass}`} title={condition}>
      {icon}
    </div>
  );
};

WeatherIcon.propTypes = {
  condition: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large'])
};

export default WeatherIcon;