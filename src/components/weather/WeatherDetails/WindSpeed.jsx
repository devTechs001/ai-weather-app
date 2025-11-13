import React from 'react';
import PropTypes from 'prop-types';

const WindSpeed = ({ value, direction }) => {
  // Convert wind direction to compass direction
  const getCompassDirection = (degrees) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  };

  return (
    <div className="detail-item">
      <div className="detail-icon">💨</div>
      <div className="detail-label">Wind</div>
      <div className="detail-value">
        {value} m/s {direction ? `(${getCompassDirection(direction)})` : ''}
      </div>
    </div>
  );
};

WindSpeed.propTypes = {
  value: PropTypes.number.isRequired,
  direction: PropTypes.number
};

export default WindSpeed;