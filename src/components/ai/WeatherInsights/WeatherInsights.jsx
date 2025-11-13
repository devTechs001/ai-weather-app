import React from 'react';
import PropTypes from 'prop-types';
import InsightCard from './InsightCard';
import SmartSuggestions from './SmartSuggestions';
import './WeatherInsights.css';

const WeatherInsights = ({ insights, location }) => {
  if (!insights || insights.length === 0) {
    return (
      <div className="weather-insights">
        <h3>AI Weather Insights for {location}</h3>
        <p>No insights available for this location.</p>
      </div>
    );
  }

  return (
    <div className="weather-insights">
      <h3>AI Weather Insights for {location}</h3>
      <div className="insights-container">
        {insights.map((insight, index) => (
          <InsightCard key={index} insight={insight} />
        ))}
      </div>
      <SmartSuggestions insights={insights} />
    </div>
  );
};

WeatherInsights.propTypes = {
  insights: PropTypes.arrayOf(PropTypes.object),
  location: PropTypes.string
};

export default WeatherInsights;