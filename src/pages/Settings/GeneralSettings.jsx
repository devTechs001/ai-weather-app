import React from 'react';

const GeneralSettings = () => {
  return (
    <div className="general-settings">
      <h2>General Settings</h2>
      <div className="setting-item">
        <label>Default Location</label>
        <input type="text" placeholder="Enter default location" />
      </div>
      <div className="setting-item">
        <label>Language</label>
        <select>
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
        </select>
      </div>
    </div>
  );
};

export default GeneralSettings;