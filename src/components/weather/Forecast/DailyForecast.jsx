import React from 'react';
import PropTypes from 'prop-types';
import ForecastCard from './ForecastCard';
import './DailyForecast.css';

const DailyForecast = ({ forecastData }) => {
  if (!forecastData || forecastData.length === 0) return <div>No daily forecast data</div>;

  // Group forecast data by day
  const dailyData = forecastData.reduce((acc, item) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {});

  // Calculate daily summary
  const dailySummaries = Object.entries(dailyData).map(([date, dayData]) => {
    const temps = dayData.map(item => item.main.temp);
    return {
      date,
      minTemp: Math.min(...temps),
      maxTemp: Math.max(...temps),
      condition: dayData[0].weather[0].description,
      icon: dayData[0].weather[0].icon
    };
  }).slice(0, 7); // Next 7 days

  return (
    <div className="daily-forecast">
      <h3>Daily Forecast</h3>
      <div className="daily-forecast-cards">
        {dailySummaries.map((day, index) => (
          <ForecastCard 
            key={index}
            date={new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
            minTemp={Math.round(day.minTemp)}
            maxTemp={Math.round(day.maxTemp)}
            icon={day.icon}
            condition={day.condition}
          />
        ))}
      </div>
    </div>
  );
};

DailyForecast.propTypes = {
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

export default DailyForecast;