import React from 'react';
import { HourlyWeather } from '../types/weather';
import {
  getWeatherIcon,
  formatTemperature,
  formatTime,
  formatWindSpeed,
  getWindDirection,
} from '../utils/weather';
import TemperatureChart from './TemperatureChart';

interface HourlyForecastProps {
  hourlyData: HourlyWeather[];
  className?: string;
}

const HourlyForecast: React.FC<HourlyForecastProps> = ({
  hourlyData,
  className = "",
}) => {
  // Take next 24 hours
  const next24Hours = hourlyData.slice(0, 24);

  return (
    <div className={`bg-white rounded-2xl shadow-lg overflow-hidden ${className}`}>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Prognoza godzinowa (24h)
        </h3>

        {/* Horizontal scrollable container */}
        <div className="overflow-x-auto">
          <div className="flex space-x-4 pb-4" style={{ minWidth: 'max-content' }}>
            {next24Hours.map((hour, index) => (
              <div
                key={hour.dt}
                className="flex-shrink-0 bg-gray-50 rounded-xl p-4 w-24 text-center hover:bg-gray-100 transition-colors duration-200"
              >
                {/* Time */}
                <div className="text-sm font-medium text-gray-900 mb-2">
                  {index === 0 ? 'Teraz' : formatTime(hour.dt)}
                </div>

                {/* Weather Icon */}
                <div className="text-2xl mb-2">
                  {getWeatherIcon(hour.weather[0].icon)}
                </div>

                {/* Temperature */}
                <div className="text-lg font-bold text-gray-900 mb-2">
                  {formatTemperature(hour.temp)}
                </div>

                {/* Precipitation */}
                <div className="text-xs text-blue-600 mb-1">
                  {Math.round(hour.pop * 100)}%
                </div>

                {/* Wind */}
                <div className="text-xs text-gray-500">
                  {formatWindSpeed(hour.wind_speed)}
                </div>
                <div className="text-xs text-gray-400">
                  {getWindDirection(hour.wind_deg)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Temperature Chart */}
        <div className="mt-6">
          <TemperatureChart hourlyData={hourlyData} />
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;
