import React from 'react';

const UnitSettings = () => {
  return (
    <div className="unit-settings">
      <h2>Unit Settings</h2>
      <div className="setting-item">
        <label>Temperature</label>
        <select>
          <option value="celsius">Celsius (°C)</option>
          <option value="fahrenheit">Fahrenheit (°F)</option>
        </select>
      </div>
      <div className="setting-item">
        <label>Wind Speed</label>
        <select>
          <option value="km/h">km/h</option>
          <option value="mph">mph</option>
          <option value="m/s">m/s</option>
        </select>
      </div>
      <div className="setting-item">
        <label>Pressure</label>
        <select>
          <option value="hPa">hPa</option>
          <option value="inHg">inHg</option>
          <option value="mmHg">mmHg</option>
        </select>
      </div>
    </div>
  );
};

export default UnitSettings;