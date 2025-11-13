import React from 'react';
import PropTypes from 'prop-types';
import './FavoriteCard.css';

const FavoriteCard = ({ location, onRemove, onSetCurrent }) => {
  return (
    <div className="favorite-card">
      <div className="favorite-name" onClick={() => onSetCurrent(location)}>
        {location.name}
      </div>
      <div className="favorite-actions">
        <button 
          className="remove-favorite-btn" 
          onClick={() => onRemove(location.id)}
          title="Remove from favorites"
        >
          ×
        </button>
      </div>
    </div>
  );
};

FavoriteCard.propTypes = {
  location: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    lat: PropTypes.number.isRequired,
    lon: PropTypes.number.isRequired
  }).isRequired,
  onRemove: PropTypes.func.isRequired,
  onSetCurrent: PropTypes.func.isRequired
};

export default FavoriteCard;