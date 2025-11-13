import React from 'react';
import PropTypes from 'prop-types';
import TemperatureChart from './TemperatureChart';
import PrecipitationChart from './PrecipitationChart';
import WindChart from './WindChart';

const WeatherTrends = ({ data, timeRange = 'week' }) => {
  if (!data) {
    return <div className="weather-trends">No weather trend data available</div>;
  }

  // Mock data for charts - in a real app, this would come from the data prop
  const mockTempData = [
    { time: 'Mon', temperature: 22 },
    { time: 'Tue', temperature: 24 },
    { time: 'Wed', temperature: 23 },
    { time: 'Thu', temperature: 25 },
    { time: 'Fri', temperature: 21 },
    { time: 'Sat', temperature: 20 },
    { time: 'Sun', temperature: 22 }
  ];

  const mockPrecipData = [
    { time: 'Mon', precipitation: 0 },
    { time: 'Tue', precipitation: 2 },
    { time: 'Wed', precipitation: 5 },
    { time: 'Thu', precipitation: 1 },
    { time: 'Fri', precipitation: 0 },
    { time: 'Sat', precipitation: 0 },
    { time: 'Sun', precipitation: 3 }
  ];

  const mockWindData = [
    { time: 'Mon', speed: 3 },
    { time: 'Tue', speed: 5 },
    { time: 'Wed', speed: 4 },
    { time: 'Thu', speed: 6 },
    { time: 'Fri', speed: 2 },
    { time: 'Sat', speed: 3 },
    { time: 'Sun', speed: 4 }
  ];

  return (
    <div className="weather-trends">
      <h2>Weather Trends - {timeRange}</h2>
      <div className="trends-grid">
        <TemperatureChart data={mockTempData} />
        <PrecipitationChart data={mockPrecipData} />
        <WindChart data={mockWindData} />
      </div>
    </div>
  );
};

WeatherTrends.propTypes = {
  data: PropTypes.object,
  timeRange: PropTypes.oneOf(['day', 'week', 'month', 'year'])
};

export default WeatherTrends;