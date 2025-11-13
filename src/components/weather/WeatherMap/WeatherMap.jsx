import React from 'react';
import PropTypes from 'prop-types';
import MapControls from './MapControls';
import './WeatherMap.css';

const WeatherMap = ({ mapData, onLocationSelect }) => {
  return (
    <div className="weather-map">
      <div className="map-container">
        {/* In a real app, this would be an actual map component */}
        <div className="map-placeholder">
          <h3>Weather Map</h3>
          <p>Interactive weather map would appear here</p>
        </div>
      </div>
      <MapControls />
    </div>
  );
};

WeatherMap.propTypes = {
  mapData: PropTypes.object,
  onLocationSelect: PropTypes.func
};

export default WeatherMap;