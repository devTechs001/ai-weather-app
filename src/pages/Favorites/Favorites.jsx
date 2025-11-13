import React from 'react';
import { Layout } from '../../components/layout';
import { FavoriteLocations } from '../../components/weather';
import { useFavoriteLocations } from '../../hooks';
import './Favorites.module.css';

const FavoritesPage = () => {
  const { favorites, removeFavorite, isFavorite } = useFavoriteLocations();

  const handleRemoveFavorite = (id) => {
    removeFavorite(id);
  };

  const handleSetCurrentLocation = (location) => {
    // In a real app, this would update the current location
    console.log('Setting current location to:', location);
  };

  return (
    <Layout>
      <div className="favorites-page">
        <h1>Favorite Locations</h1>
        <FavoriteLocations 
          favorites={favorites} 
          onRemove={handleRemoveFavorite}
          onSetCurrent={handleSetCurrentLocation}
        />
      </div>
    </Layout>
  );
};

export default FavoritesPage;