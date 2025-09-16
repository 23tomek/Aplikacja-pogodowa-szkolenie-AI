// OpenWeatherMap API configuration
export const API_CONFIG = {
  BASE_URL: 'https://api.openweathermap.org/data/2.5',
  GEO_URL: 'https://api.openweathermap.org/geo/1.0',
  // You need to get your API key from https://openweathermap.org/api
  API_KEY: process.env.REACT_APP_OPENWEATHER_API_KEY || 'demo_key_replace_with_real_key',
  UNITS: 'metric',
  LANG: 'pl',
  // Demo mode for testing without API key
  IS_DEMO: !process.env.REACT_APP_OPENWEATHER_API_KEY || 
           process.env.REACT_APP_OPENWEATHER_API_KEY.includes('demo_key') ||
           process.env.REACT_APP_OPENWEATHER_API_KEY.includes('your_openweathermap_api_key_here') ||
           process.env.REACT_APP_OPENWEATHER_API_KEY.includes('YOUR_API_KEY_HERE'),
};

// Default locations for fallback
export const DEFAULT_LOCATIONS = [
  { name: 'Warszawa', country: 'PL', lat: 52.2297, lon: 21.0122 },
  { name: 'Kraków', country: 'PL', lat: 50.0647, lon: 19.9450 },
  { name: 'Gdańsk', country: 'PL', lat: 54.3520, lon: 18.6466 },
  { name: 'Wrocław', country: 'PL', lat: 51.1079, lon: 17.0385 },
  { name: 'Poznań', country: 'PL', lat: 52.4064, lon: 16.9252 },
];

// Map configuration
export const MAP_CONFIG = {
  DEFAULT_ZOOM: 10,
  MIN_ZOOM: 3,
  MAX_ZOOM: 18,
  TILE_URL: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  ATTRIBUTION: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  WEATHER_LAYERS: {
    TEMPERATURE: 'temp_new',
    PRECIPITATION: 'precipitation_new',
    CLOUDS: 'clouds_new',
    PRESSURE: 'pressure_new',
    WIND: 'wind_new',
  }
};

