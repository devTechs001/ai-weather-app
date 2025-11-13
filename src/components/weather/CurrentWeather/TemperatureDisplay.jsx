import React from 'react';
import PropTypes from 'prop-types';

const TemperatureDisplay = ({ temperature }) => {
  return (
    <div className="temperature-display">
      <span className="temperature-value">{Math.round(temperature)}</span>
      <span className="temperature-unit">°C</span>
    </div>
  );
};

TemperatureDisplay.propTypes = {
  temperature: PropTypes.number.isRequired
};

export default TemperatureDisplay;