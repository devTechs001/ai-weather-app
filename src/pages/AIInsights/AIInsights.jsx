import React, { useState } from 'react';
import { Layout } from '../../components/layout';
import { WeatherInsights, OutfitRecommendations, ActivitySuggestions } from '../../components/ai';
import { LocationSearch } from '../../components/weather';
import { useWeather } from '../../hooks';
import './AIInsights.module.css';

const AIInsightsPage = () => {
  const [location, setLocation] = useState('New York');
  const { weatherData } = useWeather(location);

  const handleLocationChange = (newLocation) => {
    setLocation(newLocation.name || newLocation);
  };

  return (
    <Layout>
      <div className="ai-insights-page">
        <h1>AI Weather Insights</h1>
        
        <LocationSearch onLocationSelect={handleLocationChange} />
        
        {weatherData && (
          <>
            <WeatherInsights insights={[]} location={location} />
            <OutfitRecommendations weatherData={weatherData} />
            <ActivitySuggestions weatherData={weatherData} />
          </>
        )}
      </div>
    </Layout>
  );
};

export default AIInsightsPage;