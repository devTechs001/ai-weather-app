import React from 'react';
import PropTypes from 'prop-types';
import './OutfitRecommendations.css';

const OutfitRecommendations = ({ weatherData }) => {
  if (!weatherData) {
    return (
      <div className="outfit-recommendations">
        <h3>What to Wear</h3>
        <p>Provide weather data to get outfit recommendations.</p>
      </div>
    );
  }

  // Generate recommendations based on temperature
  const getOutfitRecommendation = (temp) => {
    if (temp > 25) {
      return {
        tops: "Light t-shirts, tank tops, shorts",
        bottoms: "Shorts, skirts",
        accessories: "Sun hat, sunglasses, light jacket for evening",
        notes: "Stay hydrated and protect from sun"
      };
    } else if (temp > 15) {
      return {
        tops: "T-shirts, light sweaters, long-sleeve shirts",
        bottoms: "Jeans, long pants, capris",
        accessories: "Light jacket, scarf",
        notes: "Layer clothing for temperature changes"
      };
    } else if (temp > 5) {
      return {
        tops: "Long-sleeve shirts, sweaters, light jacket",
        bottoms: "Jeans, warm pants",
        accessories: "Warm jacket, scarf, gloves",
        notes: "Dress in warm layers"
      };
    } else {
      return {
        tops: "Thermal layers, sweaters, winter coat",
        bottoms: "Warm pants, thermal leggings",
        accessories: "Winter coat, gloves, warm hat, scarf",
        notes: "Dress for cold, protect extremities"
      };
    }
  };

  const recommendation = getOutfitRecommendation(weatherData.temperature);

  return (
    <div className="outfit-recommendations">
      <h3>Outfit Recommendations for {weatherData.temperature}°C</h3>
      <div className="outfit-grid">
        <div className="outfit-section">
          <h4>Tops</h4>
          <p>{recommendation.tops}</p>
        </div>
        <div className="outfit-section">
          <h4>Bottoms</h4>
          <p>{recommendation.bottoms}</p>
        </div>
        <div className="outfit-section">
          <h4>Accessories</h4>
          <p>{recommendation.accessories}</p>
        </div>
        <div className="outfit-section notes">
          <h4>Notes</h4>
          <p>{recommendation.notes}</p>
        </div>
      </div>
    </div>
  );
};

OutfitRecommendations.propTypes = {
  weatherData: PropTypes.shape({
    temperature: PropTypes.number.isRequired
  })
};

export default OutfitRecommendations;