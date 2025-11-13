import React from 'react';
import PropTypes from 'prop-types';
import './InsightCard.css';

const InsightCard = ({ insight }) => {
  return (
    <div className="insight-card">
      <h4>{insight.title}</h4>
      <p>{insight.description}</p>
      <div className="insight-meta">
        <span className="insight-confidence">Confidence: {insight.confidence}%</span>
        <span className="insight-timestamp">{insight.timestamp}</span>
      </div>
    </div>
  );
};

InsightCard.propTypes = {
  insight: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    confidence: PropTypes.number,
    timestamp: PropTypes.string
  }).isRequired
};

export default InsightCard;