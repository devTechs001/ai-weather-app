import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useWeather, useForecast, useAirQuality } from '../hooks';
import { storageService } from '../services/storage/storage';

const WeatherContext = createContext();

const weatherReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOCATION':
      return { ...state, currentLocation: action.payload };
    case 'SET_WEATHER_DATA':
      return { ...state, currentWeather: action.payload };
    case 'SET_FORECAST_DATA':
      return { ...state, forecast: action.payload };
    case 'SET_AIR_QUALITY':
      return { ...state, airQuality: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'ADD_FAVORITE':
      return { ...state, favorites: [...state.favorites, action.payload] };
    case 'REMOVE_FAVORITE':
      return { 
        ...state, 
        favorites: state.favorites.filter(fav => fav.id !== action.payload) 
      };
    case 'SET_UNITS':
      return { ...state, units: action.payload };
    case 'SET_POLLING':
      return { ...state, polling: action.payload };
    default:
      return state;
  }
};

const WeatherProvider = ({ children }) => {
  const [state, dispatch] = useReducer(weatherReducer, {
    currentLocation: null,
    currentWeather: null,
    forecast: null,
    airQuality: null,
    favorites: [],
    units: 'metric',
    loading: false,
    error: null,
    polling: false
  });

  // Initialize favorites from storage
  useEffect(() => {
    const savedFavorites = storageService.getItem('weather-favorites') || [];
    dispatch({ type: 'SET_FAVORITES', payload: savedFavorites });
  }, []);

  // Save favorites to storage when they change
  useEffect(() => {
    storageService.setItem('weather-favorites', state.favorites);
  }, [state.favorites]);

  return (
    <WeatherContext.Provider value={{ state, dispatch }}>
      {children}
    </WeatherContext.Provider>
  );
};

const useWeatherContext = () => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeatherContext must be used within a WeatherProvider');
  }
  return context;
};

export { WeatherProvider, useWeatherContext };