import React, { useState } from 'react';
import { useForecast } from '../../hooks';
import { Forecast as ForecastComponent } from '../../components/weather';
import { Layout } from '../../components/layout';
import { LocationSearch } from '../../components/weather';
import './Forecast.module.css';

const ForecastPage = () => {
  const [location, setLocation] = useState('New York');
  const [forecastType, setForecastType] = useState('daily'); // 'daily' or 'hourly'
  
  const { forecastData, loading, error } = useForecast(location, 7);

  const handleLocationChange = (newLocation) => {
    setLocation(newLocation.name || newLocation);
  };

  return (
    <Layout>
      <div className="forecast-page">
        <h1>Weather Forecast</h1>
        
        <div className="forecast-controls">
          <LocationSearch onLocationSelect={handleLocationChange} />
          <div className="forecast-type-selector">
            <button 
              className={forecastType === 'daily' ? 'active' : ''}
              onClick={() => setForecastType('daily')}
            >
              Daily
            </button>
            <button 
              className={forecastType === 'hourly' ? 'active' : ''}
              onClick={() => setForecastType('hourly')}
            >
              Hourly
            </button>
          </div>
        </div>
        
        {error && <div className="error">Error: {error}</div>}
        
        <ForecastComponent 
          forecastData={forecastData} 
          type={forecastType} 
        />
      </div>
    </Layout>
  );
};

export default ForecastPage;