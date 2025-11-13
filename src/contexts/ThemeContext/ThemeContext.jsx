import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { storageService } from '../../services/storage/storage';

const ThemeContext = createContext();

const themeReducer = (state, action) => {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, currentTheme: action.payload };
    case 'TOGGLE_THEME':
      return { 
        ...state, 
        currentTheme: state.currentTheme === 'light' ? 'dark' : 'light' 
      };
    case 'SET_THEME_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, {
    currentTheme: 'auto', // 'light', 'dark', or 'auto'
    loading: false
  });

  // Initialize theme from storage or system preference
  useEffect(() => {
    const savedTheme = storageService.getItem('theme_preference');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    
    dispatch({ type: 'SET_THEME', payload: initialTheme });
    
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', initialTheme);
  }, []);

  // Apply theme changes to document
  useEffect(() => {
    if (state.currentTheme) {
      document.documentElement.setAttribute('data-theme', state.currentTheme);
      storageService.setItem('theme_preference', state.currentTheme);
    }
  }, [state.currentTheme]);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};

const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export { ThemeProvider, useTheme };