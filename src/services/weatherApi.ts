import axios from 'axios';
import { API_CONFIG } from '../config/api';
import { Location, WeatherData, DailyWeather } from '../types/weather';
import { mockLocations, generateMockWeatherData } from './mockWeatherData';

// Convert free API data to our expected format
const convertToWeatherData = (currentData: any, forecastData: any, lat: number, lon: number): WeatherData => {
  // Extract current weather
  const current = {
    dt: currentData.dt,
    temp: currentData.main.temp,
    feels_like: currentData.main.feels_like,
    pressure: currentData.main.pressure,
    humidity: currentData.main.humidity,
    dew_point: currentData.main.temp - ((100 - currentData.main.humidity) / 5), // Approximation
    uvi: 0, // Not available in free API
    clouds: currentData.clouds.all,
    visibility: currentData.visibility || 10000,
    wind_speed: currentData.wind?.speed || 0,
    wind_deg: currentData.wind?.deg || 0,
    wind_gust: currentData.wind?.gust,
    weather: currentData.weather,
  };

  // Process 5-day forecast data (every 3 hours)
  const hourlyData = forecastData.list.slice(0, 24).map((item: any) => ({
    dt: item.dt,
    temp: item.main.temp,
    feels_like: item.main.feels_like,
    pressure: item.main.pressure,
    humidity: item.main.humidity,
    dew_point: item.main.temp - ((100 - item.main.humidity) / 5),
    uvi: 0,
    clouds: item.clouds.all,
    visibility: item.visibility || 10000,
    wind_speed: item.wind?.speed || 0,
    wind_deg: item.wind?.deg || 0,
    wind_gust: item.wind?.gust,
    weather: item.weather,
    pop: item.pop || 0,
    rain: item.rain ? { '1h': item.rain['3h'] / 3 } : undefined,
    snow: item.snow ? { '1h': item.snow['3h'] / 3 } : undefined,
  }));

  // Group forecast by days for daily forecast
  const dailyData: DailyWeather[] = [];
  const dailyGroups: { [key: string]: any[] } = {};
  
  forecastData.list.forEach((item: any) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!dailyGroups[date]) {
      dailyGroups[date] = [];
    }
    dailyGroups[date].push(item);
  });

  Object.keys(dailyGroups).slice(0, 7).forEach(date => {
    const dayItems = dailyGroups[date];
    const temps = dayItems.map((item: any) => item.main.temp);
    const firstItem = dayItems[0];
    
    const dailyWeather: DailyWeather = {
      dt: firstItem.dt,
      sunrise: firstItem.sys?.sunrise || firstItem.dt + 21600, // Approximation
      sunset: firstItem.sys?.sunset || firstItem.dt + 64800,   // Approximation
      moonrise: firstItem.dt + 72000, // Approximation
      moonset: firstItem.dt + 14400,  // Approximation
      moon_phase: 0.5, // Approximation
      temp: {
        day: Math.max(...temps),
        min: Math.min(...temps),
        max: Math.max(...temps),
        night: temps[temps.length - 1] || temps[0],
        eve: temps[Math.floor(temps.length * 0.75)] || temps[0],
        morn: temps[0],
      },
      feels_like: {
        day: firstItem.main.feels_like,
        night: firstItem.main.feels_like,
        eve: firstItem.main.feels_like,
        morn: firstItem.main.feels_like,
      },
      pressure: firstItem.main.pressure,
      humidity: firstItem.main.humidity,
      dew_point: firstItem.main.temp - ((100 - firstItem.main.humidity) / 5),
      wind_speed: firstItem.wind?.speed || 0,
      wind_deg: firstItem.wind?.deg || 0,
      wind_gust: firstItem.wind?.gust,
      weather: firstItem.weather,
      clouds: firstItem.clouds.all,
      pop: firstItem.pop || 0,
      rain: firstItem.rain?.['3h'],
      snow: firstItem.snow?.['3h'],
      uvi: 0, // Not available in free API
    };
    
    dailyData.push(dailyWeather);
  });

  return {
    lat,
    lon,
    timezone: 'UTC',
    timezone_offset: 0,
    current,
    hourly: hourlyData,
    daily: dailyData,
  };
};

const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: 10000,
});

const geoApi = axios.create({
  baseURL: API_CONFIG.GEO_URL,
  timeout: 10000,
});

export const weatherApi = {
  // Search for locations by city name
  async searchLocations(query: string): Promise<Location[]> {
    // Use mock data in demo mode
    if (API_CONFIG.IS_DEMO) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return mockLocations.filter(location => 
        location.name.toLowerCase().includes(query.toLowerCase()) ||
        location.country.toLowerCase().includes(query.toLowerCase())
      );
    }

    try {
      const response = await geoApi.get('/direct', {
        params: {
          q: query,
          limit: 5,
          appid: API_CONFIG.API_KEY,
        },
      });
      
      return response.data.map((item: any) => ({
        name: item.name,
        country: item.country,
        state: item.state,
        lat: item.lat,
        lon: item.lon,
      }));
    } catch (error) {
      console.error('Error searching locations:', error);
      throw new Error('Nie udało się wyszukać lokalizacji');
    }
  },

  // Get current weather and forecast for location
  async getWeatherData(lat: number, lon: number): Promise<WeatherData> {
    // Use mock data in demo mode
    if (API_CONFIG.IS_DEMO) {
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const mockData = generateMockWeatherData(lat, lon);
        console.log('Demo mode: Generated mock weather data for', lat, lon);
        return mockData;
      } catch (error) {
        console.error('Error generating mock data:', error);
        throw new Error('Błąd w trybie demonstracyjnym');
      }
    }

    try {
      // Fetch current weather using free API
      const currentResponse = await api.get('/weather', {
        params: {
          lat,
          lon,
          units: API_CONFIG.UNITS,
          lang: API_CONFIG.LANG,
          appid: API_CONFIG.API_KEY,
        },
      });

      // Fetch 5-day forecast using free API
      const forecastResponse = await api.get('/forecast', {
        params: {
          lat,
          lon,
          units: API_CONFIG.UNITS,
          lang: API_CONFIG.LANG,
          appid: API_CONFIG.API_KEY,
        },
      });

      // Convert to our expected format
      const weatherData = convertToWeatherData(currentResponse.data, forecastResponse.data, lat, lon);
      return weatherData;
    } catch (error) {
      console.error('Error fetching weather data:', error);
      throw new Error('Nie udało się pobrać danych pogodowych');
    }
  },

  // Get location name from coordinates (reverse geocoding)
  async getLocationFromCoords(lat: number, lon: number): Promise<Location | null> {
    // Use mock data in demo mode
    if (API_CONFIG.IS_DEMO) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Find closest mock location or return a generic one
      const closest = mockLocations.reduce((prev, curr) => {
        const prevDist = Math.abs(prev.lat - lat) + Math.abs(prev.lon - lon);
        const currDist = Math.abs(curr.lat - lat) + Math.abs(curr.lon - lon);
        return currDist < prevDist ? curr : prev;
      });
      
      return closest;
    }

    try {
      const response = await geoApi.get('/reverse', {
        params: {
          lat,
          lon,
          limit: 1,
          appid: API_CONFIG.API_KEY,
        },
      });
      
      if (response.data.length === 0) return null;
      
      const item = response.data[0];
      return {
        name: item.name,
        country: item.country,
        state: item.state,
        lat: item.lat,
        lon: item.lon,
      };
    } catch (error) {
      console.error('Error reverse geocoding:', error);
      return null;
    }
  },
};

export default weatherApi;

