import React from 'react';
import PropTypes from 'prop-types';

const Visibility = ({ value }) => {
  return (
    <div className="detail-item">
      <div className="detail-icon">👁️</div>
      <div className="detail-label">Visibility</div>
      <div className="detail-value">{(value / 1000).toFixed(1)} km</div>
    </div>
  );
};

Visibility.propTypes = {
  value: PropTypes.number.isRequired
};

export default Visibility;