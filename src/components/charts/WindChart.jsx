import React from 'react';
import PropTypes from 'prop-types';

const WindChart = ({ data }) => {
  // In a real app, we would use a charting library
  // For now, we'll create a simple visualization

  if (!data || data.length === 0) {
    return <div className="wind-chart">No wind data available</div>;
  }

  // Find max value for scaling
  const windValues = data.map(d => d.speed || d.value);
  const maxWind = Math.max(...windValues);

  return (
    <div className="wind-chart">
      <h3>Wind Speed</h3>
      <div className="chart-container">
        {data.map((point, index) => {
          const height = maxWind > 0 ? ((point.speed || point.value) / maxWind) * 100 : 0;
          return (
            <div key={index} className="chart-bar-container">
              <div 
                className="chart-bar wind-bar" 
                style={{ height: `${height}%`, backgroundColor: '#f39c12' }}
                title={`${point.time || point.label}: ${(point.speed || point.value)} m/s`}
              />
              <div className="chart-label">{point.time || point.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

WindChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      time: PropTypes.string,
      label: PropTypes.string,
      speed: PropTypes.number,
      value: PropTypes.number,
      direction: PropTypes.number
    })
  ).isRequired
};

export default WindChart;