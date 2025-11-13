import React from 'react';
import './MapControls.css';

const MapControls = () => {
  return (
    <div className="map-controls">
      <button className="map-control-button">+</button>
      <button className="map-control-button">-</button>
      <button className="map-control-button">Reset</button>
      <select className="map-layer-selector">
        <option value="temperature">Temperature</option>
        <option value="precipitation">Precipitation</option>
        <option value="wind">Wind</option>
        <option value="pressure">Pressure</option>
      </select>
    </div>
  );
};

export default MapControls;