import React from 'react';
import PropTypes from 'prop-types';
import ForecastCard from './ForecastCard';
import './HourlyForecast.css';

const HourlyForecast = ({ forecastData }) => {
  if (!forecastData || forecastData.length === 0) return <div>No hourly forecast data</div>;

  // Get the next 12 hours of forecast
  const hourlyData = forecastData.slice(0, 12);

  return (
    <div className="hourly-forecast">
      <h3>Hourly Forecast</h3>
      <div className="hourly-forecast-cards">
        {hourlyData.map((hour, index) => (
          <ForecastCard 
            key={index} 
            time={new Date(hour.dt * 1000).toLocaleTimeString([], { hour: '2-digit' })}
            temperature={hour.main.temp}
            icon={hour.weather[0].icon}
            condition={hour.weather[0].description}
          />
        ))}
      </div>
    </div>
  );
};

HourlyForecast.propTypes = {
  forecastData: PropTypes.arrayOf(
    PropTypes.shape({
      dt: PropTypes.number.isRequired,
      main: PropTypes.shape({
        temp: PropTypes.number.isRequired
      }).isRequired,
      weather: PropTypes.arrayOf(
        PropTypes.shape({
          icon: PropTypes.string.isRequired,
          description: PropTypes.string.isRequired
        })
      ).isRequired
    })
  ).isRequired
};

export default HourlyForecast;