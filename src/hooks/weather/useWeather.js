import { useState, useEffect } from 'react';

// Custom hook for fetching weather data
const useWeather = (location, unit = 'metric') => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!location) return;

    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // In a real app, this would call an API
        // For now, we'll simulate an API call with mock data
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Mock weather data
        const mockData = {
          location: location,
          temperature: 22 + Math.floor(Math.random() * 10) - 5, // Random temp between 17-27
          feels_like: 20 + Math.floor(Math.random() * 10) - 5,
          description: ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'][Math.floor(Math.random() * 4)],
          humidity: 40 + Math.floor(Math.random() * 40),
          wind_speed: 1 + Math.floor(Math.random() * 15),
          wind_deg: Math.floor(Math.random() * 360),
          pressure: 1000 + Math.floor(Math.random() * 50),
          visibility: 5000 + Math.floor(Math.random() * 5000),
          timestamp: new Date().toISOString()
        };
        
        setWeatherData(mockData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [location, unit]);

  return { weatherData, loading, error };
};

export default useWeather;