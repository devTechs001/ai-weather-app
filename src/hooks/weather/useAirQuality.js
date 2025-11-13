import { useState, useEffect } from 'react';

// Custom hook for fetching air quality data
const useAirQuality = (location) => {
  const [airQualityData, setAirQualityData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!location) return;

    const fetchAirQuality = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // In a real app, this would call an API
        // For now, we'll simulate an API call with mock data
        await new Promise(resolve => setTimeout(resolve, 700));
        
        // Mock air quality data
        const mockData = {
          location: location,
          aqi: 25 + Math.floor(Math.random() * 150), // Random AQI between 25-175
          pollutants: {
            co: 0.2 + Math.random() * 4.8,
            no2: 5 + Math.floor(Math.random() * 200),
            o3: 20 + Math.floor(Math.random() * 160),
            pm2_5: 5 + Math.floor(Math.random() * 100),
            pm10: 10 + Math.floor(Math.random() * 150),
            so2: 1 + Math.floor(Math.random() * 20)
          },
          timestamp: new Date().toISOString()
        };
        
        setAirQualityData(mockData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAirQuality();
  }, [location]);

  return { airQualityData, loading, error };
};

export default useAirQuality;