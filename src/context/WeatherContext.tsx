import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Location, WeatherData, FavoriteLocation } from '../types/weather';

interface WeatherState {
  currentLocation: Location | null;
  weatherData: WeatherData | null;
  favorites: FavoriteLocation[];
  loading: boolean;
  error: string | null;
  searchResults: Location[];
  selectedMapLocation: Location | null;
}

type WeatherAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_CURRENT_LOCATION'; payload: Location }
  | { type: 'SET_WEATHER_DATA'; payload: WeatherData }
  | { type: 'SET_SEARCH_RESULTS'; payload: Location[] }
  | { type: 'ADD_FAVORITE'; payload: FavoriteLocation }
  | { type: 'REMOVE_FAVORITE'; payload: string }
  | { type: 'SET_FAVORITES'; payload: FavoriteLocation[] }
  | { type: 'SET_MAP_LOCATION'; payload: Location | null }
  | { type: 'CLEAR_SEARCH_RESULTS' };

const initialState: WeatherState = {
  currentLocation: null,
  weatherData: null,
  favorites: [],
  loading: false,
  error: null,
  searchResults: [],
  selectedMapLocation: null,
};

const weatherReducer = (state: WeatherState, action: WeatherAction): WeatherState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_CURRENT_LOCATION':
      return { ...state, currentLocation: action.payload };
    case 'SET_WEATHER_DATA':
      return { ...state, weatherData: action.payload, loading: false, error: null };
    case 'SET_SEARCH_RESULTS':
      return { ...state, searchResults: action.payload };
    case 'ADD_FAVORITE':
      return { ...state, favorites: [...state.favorites, action.payload] };
    case 'REMOVE_FAVORITE':
      return { ...state, favorites: state.favorites.filter(fav => fav.id !== action.payload) };
    case 'SET_FAVORITES':
      return { ...state, favorites: action.payload };
    case 'SET_MAP_LOCATION':
      return { ...state, selectedMapLocation: action.payload };
    case 'CLEAR_SEARCH_RESULTS':
      return { ...state, searchResults: [] };
    default:
      return state;
  }
};

interface WeatherContextType {
  state: WeatherState;
  dispatch: React.Dispatch<WeatherAction>;
  actions: {
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    setCurrentLocation: (location: Location) => void;
    setWeatherData: (data: WeatherData) => void;
    setSearchResults: (results: Location[]) => void;
    addFavorite: (location: FavoriteLocation) => void;
    removeFavorite: (id: string) => void;
    setFavorites: (favorites: FavoriteLocation[]) => void;
    setMapLocation: (location: Location | null) => void;
    clearSearchResults: () => void;
  };
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export const useWeather = (): WeatherContextType => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
};

interface WeatherProviderProps {
  children: ReactNode;
}

export const WeatherProvider: React.FC<WeatherProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(weatherReducer, initialState);

  const actions = {
    setLoading: (loading: boolean) => dispatch({ type: 'SET_LOADING', payload: loading }),
    setError: (error: string | null) => dispatch({ type: 'SET_ERROR', payload: error }),
    setCurrentLocation: (location: Location) => dispatch({ type: 'SET_CURRENT_LOCATION', payload: location }),
    setWeatherData: (data: WeatherData) => dispatch({ type: 'SET_WEATHER_DATA', payload: data }),
    setSearchResults: (results: Location[]) => dispatch({ type: 'SET_SEARCH_RESULTS', payload: results }),
    addFavorite: (location: FavoriteLocation) => dispatch({ type: 'ADD_FAVORITE', payload: location }),
    removeFavorite: (id: string) => dispatch({ type: 'REMOVE_FAVORITE', payload: id }),
    setFavorites: (favorites: FavoriteLocation[]) => dispatch({ type: 'SET_FAVORITES', payload: favorites }),
    setMapLocation: (location: Location | null) => dispatch({ type: 'SET_MAP_LOCATION', payload: location }),
    clearSearchResults: () => dispatch({ type: 'CLEAR_SEARCH_RESULTS' }),
  };

  return (
    <WeatherContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </WeatherContext.Provider>
  );
};

