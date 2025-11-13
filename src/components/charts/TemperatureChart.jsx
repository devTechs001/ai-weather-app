import React from 'react';
import PropTypes from 'prop-types';
import './TemperatureChart.css';

const TemperatureChart = ({ data, unit = 'celsius' }) => {
  // In a real app, we would use a charting library like Chart.js or D3
  // For now, we'll create a simple visualization

  if (!data || data.length === 0) {
    return <div className="temperature-chart">No temperature data available</div>;
  }

  // Find min and max values for scaling
  const temps = data.map(d => d.temperature || d.value);
  const minTemp = Math.min(...temps);
  const maxTemp = Math.max(...temps);
  const range = maxTemp - minTemp || 1; // Avoid division by zero

  return (
    <div className="temperature-chart">
      <h3>Temperature Trend</h3>
      <div className="chart-container">
        {data.map((point, index) => {
          const height = range > 0 ? ((point.temperature || point.value) - minTemp) / range * 100 : 50;
          return (
            <div key={index} className="chart-bar-container">
              <div 
                className="chart-bar" 
                style={{ height: `${Math.abs(height)}%`, backgroundColor: height >= 0 ? '#ff6b6b' : '#4ecdc4' }}
                title={`${point.time || point.label}: ${(point.temperature || point.value)}°${unit.charAt(0).toUpperCase()}`}
              />
              <div className="chart-label">{point.time || point.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

TemperatureChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      time: PropTypes.string,
      label: PropTypes.string,
      temperature: PropTypes.number,
      value: PropTypes.number
    })
  ).isRequired,
  unit: PropTypes.oneOf(['celsius', 'fahrenheit'])
};

export default TemperatureChart;