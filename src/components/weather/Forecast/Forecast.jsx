import React from 'react';
import PropTypes from 'prop-types';
import HourlyForecast from './HourlyForecast';
import DailyForecast from './DailyForecast';
import './Forecast.css';

const Forecast = ({ forecastData, type = 'daily' }) => {
  if (!forecastData) return <div>No forecast data available</div>;

  return (
    <div className="forecast-container">
      <h2>Weather Forecast</h2>
      {type === 'hourly' ? (
        <HourlyForecast forecastData={forecastData} />
      ) : (
        <DailyForecast forecastData={forecastData} />
      )}
    </div>
  );
};

Forecast.propTypes = {
  forecastData: PropTypes.array.isRequired,
  type: PropTypes.oneOf(['hourly', 'daily'])
};

export default Forecast;