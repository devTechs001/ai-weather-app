import React from 'react';
import PropTypes from 'prop-types';
import TemperatureDisplay from './TemperatureDisplay';
import './CurrentWeather.css';

const CurrentWeather = ({ weatherData }) => {
  if (!weatherData) return <div>No weather data available</div>;

  const { 
    location, 
    temperature, 
    feels_like, 
    description, 
    humidity, 
    wind_speed, 
    pressure,
    visibility 
  } = weatherData;

  return (
    <div className="current-weather">
      <h2>Current Weather in {location}</h2>
      <TemperatureDisplay temperature={temperature} />
      <p className="weather-description">{description}</p>
      <div className="weather-details-grid">
        <div className="weather-detail">
          <span className="detail-label">Feels Like</span>
          <span className="detail-value">{feels_like}°C</span>
        </div>
        <div className="weather-detail">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{humidity}%</span>
        </div>
        <div className="weather-detail">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{wind_speed} m/s</span>
        </div>
        <div className="weather-detail">
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{pressure} hPa</span>
        </div>
        <div className="weather-detail">
          <span className="detail-label">Visibility</span>
          <span className="detail-value">{(visibility / 1000).toFixed(1)} km</span>
        </div>
      </div>
    </div>
  );
};

CurrentWeather.propTypes = {
  weatherData: PropTypes.shape({
    location: PropTypes.string.isRequired,
    temperature: PropTypes.number.isRequired,
    feels_like: PropTypes.number.isRequired,
    description: PropTypes.string.isRequired,
    humidity: PropTypes.number.isRequired,
    wind_speed: PropTypes.number.isRequired,
    pressure: PropTypes.number.isRequired,
    visibility: PropTypes.number.isRequired
  })
};

export default CurrentWeather;