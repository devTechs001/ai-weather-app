import { useState, useEffect } from 'react';

// Custom hook for fetching weather alerts
const useWeatherAlerts = (location) => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!location) return;

    const fetchAlerts = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // In a real app, this would call an API
        // For now, we'll simulate an API call with mock data
        await new Promise(resolve => setTimeout(resolve, 600));
        
        // Mock alert data
        const mockAlerts = location.toLowerCase().includes('danger') || Math.random() > 0.8 ? [
          {
            id: 1,
            event: 'Severe Thunderstorm Warning',
            description: 'Severe thunderstorms expected with possible hail and damaging winds.',
            start: new Date().toISOString(),
            end: new Date(Date.now() + 3600000).toISOString(), // 1 hour from now
            severity: 'severe'
          }
        ] : [];
        
        setAlerts(mockAlerts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, [location]);

  return { alerts, loading, error };
};

export default useWeatherAlerts;