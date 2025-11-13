import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { storageService } from '../../services/storage/storage';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS':
      return { 
        ...state, 
        loading: false, 
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true 
      };
    case 'LOGIN_FAILURE':
      return { 
        ...state, 
        loading: false, 
        error: action.payload,
        isAuthenticated: false 
      };
    case 'LOGOUT':
      return { 
        ...state, 
        user: null, 
        token: null, 
        isAuthenticated: false,
        loading: false 
      };
    case 'CHECK_AUTH_STATUS_START':
      return { ...state, checkingAuth: true };
    case 'CHECK_AUTH_STATUS_SUCCESS':
      return { 
        ...state, 
        checkingAuth: false,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: !!action.payload.token
      };
    case 'CHECK_AUTH_STATUS_FAILURE':
      return { 
        ...state, 
        checkingAuth: false,
        user: null,
        token: null,
        isAuthenticated: false
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    checkingAuth: true
  });

  // Check auth status on app start
  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = storageService.getItem('auth_token');
      const user = storageService.getItem('user_info');
      
      if (token && user) {
        // In a real app, you would verify the token with an API call
        dispatch({
          type: 'CHECK_AUTH_STATUS_SUCCESS',
          payload: { token, user }
        });
      } else {
        dispatch({ type: 'CHECK_AUTH_STATUS_FAILURE' });
      }
    };

    checkAuthStatus();
  }, []);

  // Save token and user when they change
  useEffect(() => {
    if (state.token) {
      storageService.setItem('auth_token', state.token);
    } else {
      storageService.removeItem('auth_token');
    }

    if (state.user) {
      storageService.setItem('user_info', state.user);
    } else {
      storageService.removeItem('user_info');
    }
  }, [state.token, state.user]);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { AuthProvider, useAuth };