import React from 'react';
import { DailyWeather } from '../types/weather';
import {
  getWeatherIcon,
  formatTemperature,
  formatDate,
  getWeatherDescription,
} from '../utils/weather';

interface WeatherForecastProps {
  forecast: DailyWeather[];
  className?: string;
}

const WeatherForecast: React.FC<WeatherForecastProps> = ({
  forecast,
  className = "",
}) => {
  // Take first 7 days
  const weekForecast = forecast.slice(0, 7);

  return (
    <div className={`bg-white rounded-2xl shadow-lg overflow-hidden ${className}`}>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Prognoza 7-dniowa
        </h3>

        <div className="space-y-4">
          {weekForecast.map((day, index) => (
            <div
              key={day.dt}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors duration-200"
            >
              {/* Date */}
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900">
                  {index === 0 ? 'Dzisiaj' : formatDate(day.dt)}
                </div>
                <div className="text-sm text-gray-500 capitalize">
                  {getWeatherDescription(day.weather[0])}
                </div>
              </div>

              {/* Weather Icon */}
              <div className="flex-shrink-0 mx-4">
                <div className="text-3xl">
                  {getWeatherIcon(day.weather[0].icon)}
                </div>
              </div>

              {/* Precipitation */}
              <div className="flex-1 text-center">
                <div className="text-sm text-gray-500 mb-1">
                  Opady
                </div>
                <div className="text-sm font-medium text-blue-600">
                  {Math.round(day.pop * 100)}%
                </div>
                {(day.rain || day.snow) && (
                  <div className="text-xs text-gray-400">
                    {day.rain ? `${day.rain.toFixed(1)}mm` : `${day.snow?.toFixed(1)}mm`}
                  </div>
                )}
              </div>

              {/* Temperature Range */}
              <div className="flex-1 text-right">
                <div className="flex items-center justify-end space-x-2">
                  <span className="text-lg font-bold text-gray-900">
                    {formatTemperature(day.temp.max)}
                  </span>
                  <span className="text-gray-400">/</span>
                  <span className="text-lg text-gray-600">
                    {formatTemperature(day.temp.min)}
                  </span>
                </div>
                <div className="text-xs text-gray-500">
                  max / min
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed view toggle for mobile */}
        <div className="mt-6 md:hidden">
          <button className="w-full py-3 px-4 bg-primary text-white rounded-xl font-medium hover:bg-blue-600 transition-colors duration-200">
            Zobacz szczegóły
          </button>
        </div>
      </div>
    </div>
  );
};

export default WeatherForecast;
