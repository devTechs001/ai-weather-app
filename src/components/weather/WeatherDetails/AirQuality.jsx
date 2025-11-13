import React from 'react';
import PropTypes from 'prop-types';

const AirQuality = ({ value }) => {
  // Determine air quality level based on AQI
  const getAirQualityLevel = (aqi) => {
    if (aqi <= 50) return { level: 'Good', color: '#4CAF50' };
    if (aqi <= 100) return { level: 'Moderate', color: '#FFC107' };
    if (aqi <= 150) return { level: 'Unhealthy for Sensitive', color: '#FF9800' };
    if (aqi <= 200) return { level: 'Unhealthy', color: '#F44336' };
    if (aqi <= 300) return { level: 'Very Unhealthy', color: '#9C27B0' };
    return { level: 'Hazardous', color: '#795548' };
  };

  const { level, color } = getAirQualityLevel(value.aqi);

  return (
    <div className="detail-item">
      <div className="detail-icon">🌿</div>
      <div className="detail-label">Air Quality</div>
      <div className="detail-value" style={{ color }}>
        {value.aqi} ({level})
      </div>
    </div>
  );
};

AirQuality.propTypes = {
  value: PropTypes.shape({
    aqi: PropTypes.number.isRequired
  }).isRequired
};

export default AirQuality;