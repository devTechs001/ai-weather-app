import React from 'react';
import PropTypes from 'prop-types';

const Pressure = ({ value }) => {
  return (
    <div className="detail-item">
      <div className="detail-icon">🗜️</div>
      <div className="detail-label">Pressure</div>
      <div className="detail-value">{value} hPa</div>
    </div>
  );
};

Pressure.propTypes = {
  value: PropTypes.number.isRequired
};

export default Pressure;