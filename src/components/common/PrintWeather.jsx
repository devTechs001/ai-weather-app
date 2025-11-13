import React from 'react';
import PropTypes from 'prop-types';
import './PrintWeather.css';

const PrintWeather = ({ weatherData }) => {
  const handlePrint = () => {
    window.print();
  };

  if (!weatherData) return null;

  return (
    <button className="print-weather" onClick={handlePrint}>
      Print Weather
    </button>
  );
};

PrintWeather.propTypes = {
  weatherData: PropTypes.object
};

export default PrintWeather;