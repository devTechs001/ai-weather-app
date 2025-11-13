import React from 'react';
import PropTypes from 'prop-types';
import './WeatherAlerts.css';

const WeatherAlerts = ({ alerts = [] }) => {
  if (!alerts || alerts.length === 0) {
    return (
      <div className="weather-alerts">
        <h3>Weather Alerts</h3>
        <p>No active weather alerts</p>
      </div>
    );
  }

  return (
    <div className="weather-alerts">
      <h3>Weather Alerts</h3>
      <div className="alerts-list">
        {alerts.map((alert, index) => (
          <div key={index} className={`alert-item alert-${alert.severity}`}>
            <h4>{alert.event}</h4>
            <p>{alert.description}</p>
            <div className="alert-meta">
              <span>Starts: {new Date(alert.start).toLocaleString()}</span>
              <span>Ends: {new Date(alert.end).toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

WeatherAlerts.propTypes = {
  alerts: PropTypes.arrayOf(
    PropTypes.shape({
      event: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      start: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]).isRequired,
      end: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]).isRequired,
      severity: PropTypes.oneOf(['minor', 'moderate', 'severe', 'extreme']).isRequired
    })
  )
};

export default WeatherAlerts;