import React from 'react';
import PropTypes from 'prop-types';
import './LocationSuggestions.css';

const LocationSuggestions = ({ locations, onSelect, onClose }) => {
  if (!locations || locations.length === 0) {
    return null;
  }

  return (
    <div className="location-suggestions">
      <ul>
        {locations.map((location) => (
          <li 
            key={location.id} 
            onClick={() => onSelect(location)}
            className="suggestion-item"
          >
            {location.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

LocationSuggestions.propTypes = {
  locations: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      lat: PropTypes.number.isRequired,
      lon: PropTypes.number.isRequired
    })
  ).isRequired,
  onSelect: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

export default LocationSuggestions;