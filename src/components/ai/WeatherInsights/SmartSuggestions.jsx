import React from 'react';
import PropTypes from 'prop-types';
import './SmartSuggestions.css';

const SmartSuggestions = ({ insights }) => {
  // For now, just mock some suggestions based on insights
  const suggestions = [
    "Consider staying indoors during peak UV hours",
    "Don't forget your umbrella for the afternoon showers",
    "Great day for outdoor activities with this weather!"
  ];

  return (
    <div className="smart-suggestions">
      <h4>Smart Suggestions</h4>
      <ul>
        {suggestions.map((suggestion, index) => (
          <li key={index} className="suggestion-item">{suggestion}</li>
        ))}
      </ul>
    </div>
  );
};

SmartSuggestions.propTypes = {
  insights: PropTypes.arrayOf(PropTypes.object)
};

export default SmartSuggestions;