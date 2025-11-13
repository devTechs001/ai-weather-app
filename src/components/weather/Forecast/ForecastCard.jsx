import React from 'react';
import PropTypes from 'prop-types';
import './ForecastCard.css';

const ForecastCard = ({ 
  time, 
  date, 
  temperature, 
  minTemp, 
  maxTemp, 
  icon, 
  condition 
}) => {
  const displayTemp = temperature !== undefined ? (
    <div className="forecast-temperature">{Math.round(temperature)}°</div>
  ) : (
    <div className="forecast-temp-range">
      <span className="max-temp">{maxTemp}°</span>
      <span className="min-temp">{minTemp}°</span>
    </div>
  );

  return (
    <div className="forecast-card">
      {time && <div className="forecast-time">{time}</div>}
      {date && <div className="forecast-date">{date}</div>}
      <div className="forecast-icon">
        <img 
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`} 
          alt={condition} 
        />
      </div>
      {displayTemp}
      <div className="forecast-condition">{condition}</div>
    </div>
  );
};

ForecastCard.propTypes = {
  time: PropTypes.string,
  date: PropTypes.string,
  temperature: PropTypes.number,
  minTemp: PropTypes.number,
  maxTemp: PropTypes.number,
  icon: PropTypes.string.isRequired,
  condition: PropTypes.string.isRequired
};

export default ForecastCard;