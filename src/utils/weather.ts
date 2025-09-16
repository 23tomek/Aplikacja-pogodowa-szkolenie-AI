import { WeatherCondition } from '../types/weather';

// Weather icon mapping
export const getWeatherIcon = (iconCode: string): string => {
  const iconMap: { [key: string]: string } = {
    '01d': '☀️', // clear sky day
    '01n': '🌙', // clear sky night
    '02d': '⛅', // few clouds day
    '02n': '☁️', // few clouds night
    '03d': '☁️', // scattered clouds
    '03n': '☁️',
    '04d': '☁️', // broken clouds
    '04n': '☁️',
    '09d': '🌧️', // shower rain
    '09n': '🌧️',
    '10d': '🌦️', // rain day
    '10n': '🌧️', // rain night
    '11d': '⛈️', // thunderstorm
    '11n': '⛈️',
    '13d': '❄️', // snow
    '13n': '❄️',
    '50d': '🌫️', // mist
    '50n': '🌫️',
  };
  
  return iconMap[iconCode] || '🌤️';
};

// Format temperature
export const formatTemperature = (temp: number): string => {
  return `${Math.round(temp)}°C`;
};

// Format wind speed
export const formatWindSpeed = (speed: number): string => {
  return `${Math.round(speed * 3.6)} km/h`; // Convert m/s to km/h
};

// Format wind direction
export const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

// Format pressure
export const formatPressure = (pressure: number): string => {
  return `${pressure} hPa`;
};

// Format humidity
export const formatHumidity = (humidity: number): string => {
  return `${humidity}%`;
};

// Format visibility
export const formatVisibility = (visibility: number): string => {
  return `${(visibility / 1000).toFixed(1)} km`;
};

// Format UV index
export const getUVIndexLevel = (uvi: number): { level: string; color: string } => {
  if (uvi <= 2) return { level: 'Niski', color: 'text-green-600' };
  if (uvi <= 5) return { level: 'Umiarkowany', color: 'text-yellow-600' };
  if (uvi <= 7) return { level: 'Wysoki', color: 'text-orange-600' };
  if (uvi <= 10) return { level: 'Bardzo wysoki', color: 'text-red-600' };
  return { level: 'Ekstremalny', color: 'text-purple-600' };
};

// Format date
export const formatDate = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleDateString('pl-PL', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

// Format time
export const formatTime = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleTimeString('pl-PL', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Get weather description in Polish
export const getWeatherDescription = (condition: WeatherCondition): string => {
  const descriptions: { [key: string]: string } = {
    'clear sky': 'bezchmurnie',
    'few clouds': 'małe zachmurzenie',
    'scattered clouds': 'umiarkowane zachmurzenie',
    'broken clouds': 'duże zachmurzenie',
    'shower rain': 'przelotne opady',
    'rain': 'deszcz',
    'thunderstorm': 'burza',
    'snow': 'śnieg',
    'mist': 'mgła',
    'fog': 'mgła',
    'haze': 'zamglenie',
  };
  
  return descriptions[condition.description.toLowerCase()] || condition.description;
};

// Calculate "feels like" temperature description
export const getFeelsLikeDescription = (actual: number, feelsLike: number): string => {
  const diff = feelsLike - actual;
  if (Math.abs(diff) < 2) return 'Temperatura odczuwalna podobna do rzeczywistej';
  if (diff > 0) return `Odczuwalna o ${Math.round(diff)}°C cieplej`;
  return `Odczuwalna o ${Math.round(Math.abs(diff))}°C chłodniej`;
};

// Get precipitation probability text
export const getPrecipitationText = (pop: number): string => {
  const percentage = Math.round(pop * 100);
  if (percentage === 0) return 'Brak opadów';
  if (percentage <= 30) return `${percentage}% - małe prawdopodobieństwo`;
  if (percentage <= 60) return `${percentage}% - umiarkowane prawdopodobieństwo`;
  return `${percentage}% - duże prawdopodobieństwo`;
};

