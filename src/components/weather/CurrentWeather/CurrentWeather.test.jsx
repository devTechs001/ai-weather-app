import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import CurrentWeather from './CurrentWeather';

const mockWeatherData = {
  location: 'New York',
  temperature: 22,
  feels_like: 21,
  description: 'Sunny',
  humidity: 65,
  wind_speed: 3.5,
  pressure: 1013,
  visibility: 10000
};

describe('CurrentWeather Component', () => {
  test('renders weather information correctly', () => {
    render(<CurrentWeather weatherData={mockWeatherData} />);
    
    expect(screen.getByText(/Current Weather in New York/i)).toBeInTheDocument();
    expect(screen.getByText('22°C')).toBeInTheDocument();
    expect(screen.getByText('Sunny')).toBeInTheDocument();
    expect(screen.getByText('Feels Like')).toBeInTheDocument();
    expect(screen.getByText('Humidity')).toBeInTheDocument();
  });

  test('renders correctly when no weather data is provided', () => {
    render(<CurrentWeather weatherData={null} />);
    expect(screen.getByText('No weather data available')).toBeInTheDocument();
  });
});