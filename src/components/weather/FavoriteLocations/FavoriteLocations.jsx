import React from 'react';
import PropTypes from 'prop-types';
import FavoriteCard from './FavoriteCard';
import './FavoriteLocations.css';

const FavoriteLocations = ({ favorites, onRemove, onSetCurrent }) => {
  if (!favorites || favorites.length === 0) {
    return (
      <div className="favorite-locations">
        <h3>Favorites</h3>
        <p>No favorite locations added yet</p>
      </div>
    );
  }

  return (
    <div className="favorite-locations">
      <h3>Your Favorite Locations</h3>
      <div className="favorites-list">
        {favorites.map((location) => (
          <FavoriteCard
            key={location.id}
            location={location}
            onRemove={onRemove}
            onSetCurrent={onSetCurrent}
          />
        ))}
      </div>
    </div>
  );
};

FavoriteLocations.propTypes = {
  favorites: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      lat: PropTypes.number.isRequired,
      lon: PropTypes.number.isRequired
    })
  ).isRequired,
  onRemove: PropTypes.func.isRequired,
  onSetCurrent: PropTypes.func.isRequired
};

export default FavoriteLocations;