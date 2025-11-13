import React from 'react';
import PropTypes from 'prop-types';
import './MLPredictions.css';

const MLPredictions = ({ predictions }) => {
  if (!predictions || predictions.length === 0) {
    return (
      <div className="ml-predictions">
        <h3>Machine Learning Predictions</h3>
        <p>No predictions available.</p>
      </div>
    );
  }

  return (
    <div className="ml-predictions">
      <h3>Weather Predictions</h3>
      <div className="predictions-grid">
        {predictions.map((prediction, index) => (
          <div key={index} className="prediction-card">
            <h4>{prediction.date}</h4>
            <div className="prediction-info">
              <div>High: {prediction.high_temp}°C</div>
              <div>Low: {prediction.low_temp}°C</div>
              <div>Condition: {prediction.condition}</div>
              <div className="confidence">Confidence: {prediction.confidence}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

MLPredictions.propTypes = {
  predictions: PropTypes.arrayOf(
    PropTypes.shape({
      date: PropTypes.string.isRequired,
      high_temp: PropTypes.number.isRequired,
      low_temp: PropTypes.number.isRequired,
      condition: PropTypes.string.isRequired,
      confidence: PropTypes.number.isRequired
    })
  )
};

export default MLPredictions;