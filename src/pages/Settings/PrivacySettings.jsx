import React from 'react';

const PrivacySettings = () => {
  return (
    <div className="privacy-settings">
      <h2>Privacy Settings</h2>
      <div className="setting-item">
        <label>
          <input type="checkbox" /> Share location for weather data
        </label>
      </div>
      <div className="setting-item">
        <label>
          <input type="checkbox" /> Allow data analytics
        </label>
      </div>
      <div className="setting-item">
        <label>
          <input type="checkbox" /> Enable personalized recommendations
        </label>
      </div>
    </div>
  );
};

export default PrivacySettings;