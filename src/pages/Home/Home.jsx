import React, { useState, useEffect } from 'react';
import { useWeather, useForecast, useAirQuality } from '../../hooks';
import { CurrentWeather, Forecast, WeatherAlerts, LocationSearch, FavoriteLocations } from '../../components/weather';
import { WeatherInsights, AIChat } from '../../components/ai';
import { Layout } from '../../components/layout';
import { useWeatherContext } from '../../contexts';
import './Home.module.css';

const Home = () => {
  const [location, setLocation] = useState('New York');
  const { state: weatherState, dispatch: weatherDispatch } = useWeatherContext();
  
  const { weatherData, loading: weatherLoading, error: weatherError } = useWeather(location);
  const { forecastData, loading: forecastLoading } = useForecast(location);
  const { airQualityData, loading: airQualityLoading } = useAirQuality(location);

  const handleLocationChange = (newLocation) => {
    setLocation(newLocation.name || newLocation);
  };

  return (
    <Layout>
      <div className="home-page">
        <h1>AI Weather App</h1>
        
        <LocationSearch onLocationSelect={handleLocationChange} />
        
        {weatherError && <div className="error">Error: {weatherError}</div>}
        
        <div className="weather-content">
          <div className="main-weather">
            <CurrentWeather weatherData={weatherData} />
          </div>
          
          <div className="side-panel">
            <WeatherInsights weatherData={weatherData} location={location} />
            <AIChat weatherData={weatherData} location={location} />
          </div>
        </div>
        
        <div className="forecast-section">
          <Forecast forecastData={forecastData} />
        </div>
        
        <div className="additional-info">
          <WeatherAlerts alerts={[]} />
        </div>
      </div>
    </Layout>
  );
};

export default Home;