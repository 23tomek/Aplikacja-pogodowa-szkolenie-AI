import React from 'react';
import { CurrentWeather as CurrentWeatherType, Location } from '../types/weather';
import {
  getWeatherIcon,
  formatTemperature,
  formatWindSpeed,
  getWindDirection,
  formatPressure,
  formatHumidity,
  formatVisibility,
  getUVIndexLevel,
  getWeatherDescription,
  getFeelsLikeDescription,
} from '../utils/weather';

interface CurrentWeatherProps {
  weather: CurrentWeatherType;
  location: Location;
  className?: string;
}

const CurrentWeather: React.FC<CurrentWeatherProps> = ({
  weather,
  location,
  className = "",
}) => {
  const uvIndex = getUVIndexLevel(weather.uvi);
  const weatherDescription = getWeatherDescription(weather.weather[0]);
  const feelsLikeDesc = getFeelsLikeDescription(weather.temp, weather.feels_like);

  return (
    <div className={`bg-white rounded-2xl shadow-lg overflow-hidden ${className}`}>
      {/* Header with location */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">{location.name}</h2>
            <p className="text-blue-100">{location.country}</p>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-sm">
              {new Date(weather.dt * 1000).toLocaleDateString('pl-PL', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
            <p className="text-blue-100 text-sm">
              {new Date(weather.dt * 1000).toLocaleTimeString('pl-PL', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Main weather display */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="text-6xl mr-4">
              {getWeatherIcon(weather.weather[0].icon)}
            </div>
            <div>
              <div className="text-4xl font-bold text-gray-900">
                {formatTemperature(weather.temp)}
              </div>
              <div className="text-lg text-gray-600 capitalize">
                {weatherDescription}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg text-gray-600">
              Odczuwalna
            </div>
            <div className="text-2xl font-semibold text-gray-800">
              {formatTemperature(weather.feels_like)}
            </div>
          </div>
        </div>

        {/* Feels like description */}
        <div className="mb-6 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-700">{feelsLikeDesc}</p>
        </div>

        {/* Weather details grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Wind */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
              <span className="text-sm font-medium text-gray-600">Wiatr</span>
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {formatWindSpeed(weather.wind_speed)}
            </div>
            <div className="text-sm text-gray-500">
              {getWindDirection(weather.wind_deg)} ({weather.wind_deg}°)
            </div>
            {weather.wind_gust && (
              <div className="text-xs text-gray-500 mt-1">
                Porywy: {formatWindSpeed(weather.wind_gust)}
              </div>
            )}
          </div>

          {/* Humidity */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              <span className="text-sm font-medium text-gray-600">Wilgotność</span>
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {formatHumidity(weather.humidity)}
            </div>
          </div>

          {/* Pressure */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-sm font-medium text-gray-600">Ciśnienie</span>
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {formatPressure(weather.pressure)}
            </div>
          </div>

          {/* Visibility */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span className="text-sm font-medium text-gray-600">Widoczność</span>
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {formatVisibility(weather.visibility)}
            </div>
          </div>

          {/* UV Index */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <span className="text-sm font-medium text-gray-600">Indeks UV</span>
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {Math.round(weather.uvi)}
            </div>
            <div className={`text-sm font-medium ${uvIndex.color}`}>
              {uvIndex.level}
            </div>
          </div>

          {/* Cloudiness */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              <span className="text-sm font-medium text-gray-600">Zachmurzenie</span>
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {weather.clouds}%
            </div>
          </div>

          {/* Dew Point */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
              </svg>
              <span className="text-sm font-medium text-gray-600">Punkt rosy</span>
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {formatTemperature(weather.dew_point)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;

