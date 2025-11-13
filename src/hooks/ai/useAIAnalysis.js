import { useState, useEffect } from 'react';

// Custom hook for AI weather analysis
const useAIAnalysis = (weatherData) => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!weatherData) return;

    const analyzeWeather = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Simulate AI analysis
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock AI analysis
        const mockAnalysis = {
          summary: `The current weather in ${weatherData.location} is ${weatherData.description} with a temperature of ${weatherData.temperature}°C. The humidity is at ${weatherData.humidity}%, and winds are coming from the ${getWindDirection(weatherData.wind_deg)} at ${weatherData.wind_speed} m/s.`,
          insights: [
            {
              title: "Weather Pattern",
              description: "Stable high-pressure system bringing clear conditions",
              confidence: 85
            },
            {
              title: "UV Exposure",
              description: "Moderate UV levels, sunscreen recommended during peak hours",
              confidence: 90
            },
            {
              title: "Precipitation Outlook",
              description: "No precipitation expected in the next 24 hours",
              confidence: 80
            }
          ],
          recommendations: [
            "Perfect conditions for outdoor activities",
            "Stay hydrated as humidity levels may cause discomfort",
            "Ideal time for photography with clear skies"
          ],
          timestamp: new Date().toISOString()
        };
        
        setAnalysis(mockAnalysis);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    analyzeWeather();
  }, [weatherData]);

  // Helper function to get wind direction
  const getWindDirection = (degrees) => {
    if (degrees === undefined) return 'variable';
    
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  };

  return { analysis, loading, error };
};

export default useAIAnalysis;