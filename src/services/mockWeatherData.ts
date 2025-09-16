import { WeatherData, Location } from '../types/weather';

// Mock weather data for demo purposes
export const mockWeatherData: WeatherData = {
  lat: 52.2297,
  lon: 21.0122,
  timezone: 'Europe/Warsaw',
  timezone_offset: 3600,
  current: {
    dt: Date.now() / 1000,
    temp: 18,
    feels_like: 16,
    pressure: 1013,
    humidity: 65,
    dew_point: 11,
    uvi: 4.2,
    clouds: 40,
    visibility: 10000,
    wind_speed: 3.5,
    wind_deg: 180,
    weather: [
      {
        id: 802,
        main: 'Clouds',
        description: 'scattered clouds',
        icon: '03d',
      },
    ],
  },
  hourly: Array.from({ length: 24 }, (_, i) => ({
    dt: (Date.now() / 1000) + (i * 3600),
    temp: 18 + Math.sin(i / 4) * 5,
    feels_like: 16 + Math.sin(i / 4) * 5,
    pressure: 1013 + Math.random() * 10 - 5,
    humidity: 65 + Math.random() * 20 - 10,
    dew_point: 11 + Math.random() * 4 - 2,
    uvi: Math.max(0, 4 - Math.abs(i - 12) / 3),
    clouds: 40 + Math.random() * 40,
    visibility: 10000,
    wind_speed: 3.5 + Math.random() * 2,
    wind_deg: 180 + Math.random() * 60 - 30,
    weather: [
      {
        id: 802,
        main: 'Clouds',
        description: 'scattered clouds',
        icon: i > 6 && i < 18 ? '03d' : '03n',
      },
    ],
    pop: Math.random() * 0.3,
  })),
  daily: Array.from({ length: 7 }, (_, i) => ({
    dt: (Date.now() / 1000) + (i * 86400),
    sunrise: (Date.now() / 1000) + (i * 86400) + 21600, // 6 AM
    sunset: (Date.now() / 1000) + (i * 86400) + 64800,  // 6 PM
    moonrise: (Date.now() / 1000) + (i * 86400) + 72000,
    moonset: (Date.now() / 1000) + (i * 86400) + 14400,
    moon_phase: (i / 7),
    temp: {
      day: 20 + Math.sin(i) * 3,
      min: 12 + Math.sin(i) * 2,
      max: 25 + Math.sin(i) * 4,
      night: 14 + Math.sin(i) * 2,
      eve: 18 + Math.sin(i) * 3,
      morn: 15 + Math.sin(i) * 2,
    },
    feels_like: {
      day: 18 + Math.sin(i) * 3,
      night: 12 + Math.sin(i) * 2,
      eve: 16 + Math.sin(i) * 3,
      morn: 13 + Math.sin(i) * 2,
    },
    pressure: 1013 + Math.random() * 20 - 10,
    humidity: 65 + Math.random() * 20 - 10,
    dew_point: 11 + Math.random() * 4 - 2,
    wind_speed: 3.5 + Math.random() * 3,
    wind_deg: 180 + Math.random() * 180 - 90,
    weather: [
      {
        id: 800 + Math.floor(Math.random() * 4),
        main: ['Clear', 'Clouds', 'Rain', 'Snow'][Math.floor(Math.random() * 4)],
        description: ['clear sky', 'few clouds', 'light rain', 'light snow'][Math.floor(Math.random() * 4)],
        icon: ['01d', '02d', '10d', '13d'][Math.floor(Math.random() * 4)],
      },
    ],
    clouds: Math.random() * 100,
    pop: Math.random() * 0.8,
    rain: Math.random() > 0.7 ? Math.random() * 5 : undefined,
    snow: Math.random() > 0.9 ? Math.random() * 2 : undefined,
    uvi: 4 + Math.random() * 6,
  })),
};

export const mockLocations: Location[] = [
  { name: 'Warszawa', country: 'PL', lat: 52.2297, lon: 21.0122 },
  { name: 'Kraków', country: 'PL', lat: 50.0647, lon: 19.9450 },
  { name: 'Gdańsk', country: 'PL', lat: 54.3520, lon: 18.6466 },
  { name: 'Wrocław', country: 'PL', lat: 51.1079, lon: 17.0385 },
  { name: 'Poznań', country: 'PL', lat: 52.4064, lon: 16.9252 },
];

// Generate mock weather data for any location
export const generateMockWeatherData = (lat: number, lon: number): WeatherData => {
  const baseTemp = 15 + Math.random() * 15; // Random temperature between 15-30°C
  
  return {
    ...mockWeatherData,
    lat,
    lon,
    current: {
      ...mockWeatherData.current,
      dt: Math.floor(Date.now() / 1000),
      temp: baseTemp,
      feels_like: baseTemp + (Math.random() * 4 - 2), // ±2°C difference
    },
    hourly: mockWeatherData.hourly.map((hour, i) => ({
      ...hour,
      dt: Math.floor(Date.now() / 1000) + (i * 3600),
      temp: baseTemp + Math.sin(i / 4) * 5,
      feels_like: baseTemp + Math.sin(i / 4) * 5 + (Math.random() * 2 - 1),
    })),
    daily: mockWeatherData.daily.map((day, i) => ({
      ...day,
      dt: Math.floor(Date.now() / 1000) + (i * 86400),
      sunrise: Math.floor(Date.now() / 1000) + (i * 86400) + 21600,
      sunset: Math.floor(Date.now() / 1000) + (i * 86400) + 64800,
      moonrise: Math.floor(Date.now() / 1000) + (i * 86400) + 72000,
      moonset: Math.floor(Date.now() / 1000) + (i * 86400) + 14400,
      temp: {
        ...day.temp,
        day: baseTemp + Math.sin(i) * 3,
        min: baseTemp - 5 + Math.sin(i) * 2,
        max: baseTemp + 5 + Math.sin(i) * 4,
        night: baseTemp - 3 + Math.sin(i) * 2,
        eve: baseTemp - 1 + Math.sin(i) * 3,
        morn: baseTemp - 2 + Math.sin(i) * 2,
      },
      feels_like: {
        day: baseTemp + Math.sin(i) * 3 - 1,
        night: baseTemp - 3 + Math.sin(i) * 2 - 1,
        eve: baseTemp - 1 + Math.sin(i) * 3 - 1,
        morn: baseTemp - 2 + Math.sin(i) * 2 - 1,
      },
    })),
  };
};
