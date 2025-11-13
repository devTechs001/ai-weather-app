import React, { useState } from 'react';
import PropTypes from 'prop-types';
import LocationSuggestions from './LocationSuggestions';
import './LocationSearch.css';

const LocationSearch = ({ onLocationSelect, placeholder = "Search for a location..." }) => {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  // Mock location data - in a real app, this would come from an API
  const mockLocations = [
    { id: 1, name: 'New York, NY', lat: 40.7128, lon: -74.0060 },
    { id: 2, name: 'Los Angeles, CA', lat: 34.0522, lon: -118.2437 },
    { id: 3, name: 'Chicago, IL', lat: 41.8781, lon: -87.6298 },
    { id: 4, name: 'Houston, TX', lat: 29.7604, lon: -95.3698 },
    { id: 5, name: 'Phoenix, AZ', lat: 33.4484, lon: -112.0740 }
  ];

  const handleInputChange = (e) => {
    setQuery(e.target.value);
    setShowSuggestions(e.target.value.length > 2);
  };

  const handleSelectLocation = (location) => {
    onLocationSelect(location);
    setQuery(location.name);
    setShowSuggestions(false);
  };

  const filteredLocations = query 
    ? mockLocations.filter(location => 
        location.name.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="location-search">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        placeholder={placeholder}
        className="location-search-input"
        onFocus={() => query && setShowSuggestions(true)}
      />
      {showSuggestions && (
        <LocationSuggestions 
          locations={filteredLocations} 
          onSelect={handleSelectLocation}
          onClose={() => setShowSuggestions(false)}
        />
      )}
    </div>
  );
};

LocationSearch.propTypes = {
  onLocationSelect: PropTypes.func.isRequired,
  placeholder: PropTypes.string
};

export default LocationSearch;