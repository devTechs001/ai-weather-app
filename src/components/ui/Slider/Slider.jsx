import React, { useState } from 'react';
import PropTypes from 'prop-types';

const Slider = ({ min, max, value, onChange, step = 1, label }) => {
  const [sliderValue, setSliderValue] = useState(value || min);

  const handleChange = (e) => {
    const newValue = Number(e.target.value);
    setSliderValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  return (
    <div className="slider-container">
      {label && <label className="slider-label">{label}: {sliderValue}</label>}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={sliderValue}
        onChange={handleChange}
        className="slider"
      />
    </div>
  );
};

Slider.propTypes = {
  min: PropTypes.number.isRequired,
  max: PropTypes.number.isRequired,
  value: PropTypes.number,
  onChange: PropTypes.func,
  step: PropTypes.number,
  label: PropTypes.string
};

export default Slider;