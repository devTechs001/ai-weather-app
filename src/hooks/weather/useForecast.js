import { useState, useEffect } from 'react';

// Custom hook for fetching forecast data
const useForecast = (location, days = 5) => {
  const [forecastData, setForecastData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!location) return;

    const fetchForecast = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // In a real app, this would call an API
        // For now, we'll simulate an API call with mock data
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Generate mock forecast data
        const mockForecast = [];
        for (let i = 0; i < days; i++) {
          const date = new Date();
          date.setDate(date.getDate() + i);
          
          mockForecast.push({
            date: date.toISOString().split('T')[0],
            day: date.toLocaleDateString('en-US', { weekday: 'long' }),
            min_temp: 15 + Math.floor(Math.random() * 10),
            max_temp: 20 + Math.floor(Math.random() * 15),
            condition: ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy', 'Thunderstorms'][Math.floor(Math.random() * 5)],
            humidity: 40 + Math.floor(Math.random() * 40),
            wind_speed: 2 + Math.floor(Math.random() * 12)
          });
        }
        
        setForecastData(mockForecast);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchForecast();
  }, [location, days]);

  return { forecastData, loading, error };
};

export default useForecast;