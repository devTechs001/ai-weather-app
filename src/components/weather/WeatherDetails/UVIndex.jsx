import React from 'react';
import PropTypes from 'prop-types';

const UVIndex = ({ value }) => {
  // Determine UV index level
  const getUVLevel = (index) => {
    if (index <= 2) return { level: 'Low', color: '#4CAF50' };
    if (index <= 5) return { level: 'Moderate', color: '#FFC107' };
    if (index <= 7) return { level: 'High', color: '#FF9800' };
    if (index <= 10) return { level: 'Very High', color: '#F44336' };
    return { level: 'Extreme', color: '#9C27B0' };
  };

  const { level, color } = getUVLevel(value);

  return (
    <div className="detail-item">
      <div className="detail-icon">☀️</div>
      <div className="detail-label">UV Index</div>
      <div className="detail-value" style={{ color }}>
        {value} ({level})
      </div>
    </div>
  );
};

UVIndex.propTypes = {
  value: PropTypes.number.isRequired
};

export default UVIndex;