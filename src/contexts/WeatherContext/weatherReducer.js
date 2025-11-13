// Weather Reducer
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

export default weatherReducer;