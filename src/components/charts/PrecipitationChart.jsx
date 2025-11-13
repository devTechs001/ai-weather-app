import React from 'react';
import PropTypes from 'prop-types';

const PrecipitationChart = ({ data }) => {
  // In a real app, we would use a charting library
  // For now, we'll create a simple visualization

  if (!data || data.length === 0) {
    return <div className="precipitation-chart">No precipitation data available</div>;
  }

  // Find max value for scaling
  const precipValues = data.map(d => d.precipitation || d.value);
  const maxPrecip = Math.max(...precipValues);

  return (
    <div className="precipitation-chart">
      <h3>Precipitation Forecast</h3>
      <div className="chart-container">
        {data.map((point, index) => {
          const height = maxPrecip > 0 ? ((point.precipitation || point.value) / maxPrecip) * 100 : 0;
          return (
            <div key={index} className="chart-bar-container">
              <div 
                className="chart-bar precipitation-bar" 
                style={{ height: `${height}%`, backgroundColor: '#4a90e2' }}
                title={`${point.time || point.label}: ${(point.precipitation || point.value)}mm`}
              />
              <div className="chart-label">{point.time || point.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

PrecipitationChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      time: PropTypes.string,
      label: PropTypes.string,
      precipitation: PropTypes.number,
      value: PropTypes.number
    })
  ).isRequired
};

export default PrecipitationChart;