import React from 'react';
import { Layout } from '../../components/layout';
import { WeatherMap } from '../../components/weather';
import './Map.module.css';

const MapPage = () => {
  // Mock map data
  const mockMapData = {
    type: 'weather',
    locations: [
      { id: 1, name: 'New York', lat: 40.7128, lon: -74.0060, temp: 22 },
      { id: 2, name: 'Los Angeles', lat: 34.0522, lon: -118.2437, temp: 25 },
      { id: 3, name: 'Chicago', lat: 41.8781, lon: -87.6298, temp: 18 }
    ]
  };

  return (
    <Layout>
      <div className="map-page">
        <h1>Weather Map</h1>
        <WeatherMap mapData={mockMapData} />
      </div>
    </Layout>
  );
};

export default MapPage;