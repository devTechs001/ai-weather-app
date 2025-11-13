import React from 'react';
import './WeatherAnimations.css';

const WeatherAnimations = ({ condition }) => {
  // Render different animations based on weather condition
  const renderAnimation = () => {
    switch (condition?.toLowerCase()) {
      case 'clear sky':
        return <div className="sun-animation"></div>;
      case 'few clouds':
      case 'scattered clouds':
        return <div className="cloud-animation"></div>;
      case 'rain':
        return <div className="rain-animation"></div>;
      case 'thunderstorm':
        return <div className="thunder-animation"></div>;
      case 'snow':
        return <div className="snow-animation"></div>;
      default:
        return <div className="generic-weather-animation"></div>;
    }
  };

  return (
    <div className="weather-animations">
      {renderAnimation()}
    </div>
  );
};

export default WeatherAnimations;