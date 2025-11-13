import React from 'react';
import PropTypes from 'prop-types';

const Humidity = ({ value }) => {
  return (
    <div className="detail-item">
      <div className="detail-icon">💧</div>
      <div className="detail-label">Humidity</div>
      <div className="detail-value">{value}%</div>
    </div>
  );
};

Humidity.propTypes = {
  value: PropTypes.number.isRequired
};

export default Humidity;