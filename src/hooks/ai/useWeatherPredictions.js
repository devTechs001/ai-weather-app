import { useState, useEffect } from 'react';

// Custom hook for ML weather predictions
const useWeatherPredictions = (location, days = 7) => {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!location) return;

    const fetchPredictions = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Simulate API call to ML service
        await new Promise(resolve => setTimeout(resolve, 1200));
        
        // Generate mock ML predictions
        const mockPredictions = [];
        
        for (let i = 1; i <= days; i++) {
          const date = new Date();
          date.setDate(date.getDate() + i);
          
          // Generate prediction with some variation
          const baseTemp = 20; // Base temperature
          const tempVariation = 5 * Math.sin(i / 2); // Simulate weather patterns
          const temp = baseTemp + tempVariation + (Math.random() * 6 - 3); // Add some randomness
          
          const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rain', 'Thunderstorms', 'Clear'];
          const condition = conditions[Math.floor(Math.random() * conditions.length)];
          
          mockPredictions.push({
            date: date.toISOString().split('T')[0],
            day: date.toLocaleDateString('en-US', { weekday: 'long' }),
            high_temp: Math.round(temp + 2),
            low_temp: Math.round(temp - 2),
            condition: condition,
            precipitation_prob: Math.min(100, Math.max(0, Math.round(Math.random() * 80))),
            confidence: Math.round(70 + Math.random() * 25), // Confidence between 70-95%
            timestamp: new Date().toISOString()
          });
        }
        
        setPredictions(mockPredictions);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPredictions();
  }, [location, days]);

  return { predictions, loading, error };
};

export default useWeatherPredictions;