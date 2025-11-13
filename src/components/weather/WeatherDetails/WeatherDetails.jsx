import React from 'react';
import PropTypes from 'prop-types';
import Humidity from './Humidity';
import WindSpeed from './WindSpeed';
import Pressure from './Pressure';
import Visibility from './Visibility';
import UVIndex from './UVIndex';
import AirQuality from './AirQuality';
import './WeatherDetails.css';

const WeatherDetails = ({ weatherData }) => {
  if (!weatherData) return null;

  return (
    <div className="weather-details">
      <h3>Weather Details</h3>
      <div className="details-grid">
        <Humidity value={weatherData.humidity} />
        <WindSpeed value={weatherData.wind_speed} direction={weatherData.wind_deg} />
        <Pressure value={weatherData.pressure} />
        <Visibility value={weatherData.visibility} />
        <UVIndex value={weatherData.uvi || 0} />
        <AirQuality value={weatherData.air_quality || { aqi: 0 }} />
      </div>
    </div>
  );
};

WeatherDetails.propTypes = {
  weatherData: PropTypes.shape({
    humidity: PropTypes.number.isRequired,
    wind_speed: PropTypes.number.isRequired,
    wind_deg: PropTypes.number,
    pressure: PropTypes.number.isRequired,
    visibility: PropTypes.number.isRequired,
    uvi: PropTypes.number,
    air_quality: PropTypes.object
  })
};

export default WeatherDetails;