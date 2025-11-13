import React from 'react';
import PropTypes from 'prop-types';
import WeatherIcon from './WeatherIcon';

const AnimatedWeatherIcon = ({ condition, size = 'medium' }) => {
  return (
    <div className="animated-weather-icon">
      <WeatherIcon condition={condition} size={size} />
    </div>
  );
};

AnimatedWeatherIcon.propTypes = {
  condition: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large'])
};

export default AnimatedWeatherIcon;