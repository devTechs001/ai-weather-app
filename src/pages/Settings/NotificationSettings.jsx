import React from 'react';

const NotificationSettings = () => {
  return (
    <div className="notification-settings">
      <h2>Notification Settings</h2>
      <div className="setting-item">
        <label>
          <input type="checkbox" /> Enable notifications
        </label>
      </div>
      <div className="setting-item">
        <label>
          <input type="checkbox" /> Weather alerts
        </label>
      </div>
      <div className="setting-item">
        <label>
          <input type="checkbox" /> Severe weather warnings
        </label>
      </div>
    </div>
  );
};

export default NotificationSettings;