import React, { useEffect, useState } from 'react';
import { WeatherProvider } from './context/WeatherContext';
import { useGeolocation } from './hooks/useGeolocation';
import { useFavorites } from './hooks/useFavorites';
import { weatherApi } from './services/weatherApi';
import { Location } from './types/weather';
import { DEFAULT_LOCATIONS, API_CONFIG } from './config/api';

// Components
import LocationSearch from './components/LocationSearch';
import CurrentWeather from './components/CurrentWeather';
import WeatherForecast from './components/WeatherForecast';
import HourlyForecast from './components/HourlyForecast';
import WeatherMap from './components/WeatherMap';
import FavoriteLocations from './components/FavoriteLocations';
import TemperatureChart from './components/TemperatureChart';
import WeeklyTemperatureChart from './components/WeeklyTemperatureChart';

function AppContent() {
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const geolocation = useGeolocation();
  const favorites = useFavorites();

  // Load default location on mount
  useEffect(() => {
    if (!currentLocation) {
      // Load Warsaw as default
      setCurrentLocation(DEFAULT_LOCATIONS[0]);
    }
  }, [currentLocation]);

  // Fetch weather data when location changes
  useEffect(() => {
    if (currentLocation) {
      fetchWeatherData(currentLocation);
    }
  }, [currentLocation]);

  const fetchWeatherData = async (location: Location) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await weatherApi.getWeatherData(location.lat, location.lon);
      setWeatherData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Wystąpił błąd podczas pobierania danych');
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSelect = (location: Location) => {
    setCurrentLocation(location);
  };

  const handleGeolocationClick = async () => {
    await geolocation.getCurrentLocation();
    if (geolocation.location) {
      setCurrentLocation(geolocation.location);
    }
  };

  const handleAddToFavorites = () => {
    if (!currentLocation) return;
    
    const success = favorites.addFavorite(currentLocation);
    if (!success) {
      if (favorites.isFavorite(currentLocation)) {
        setError('Ta lokalizacja jest już w ulubionych');
      } else {
        setError('Osiągnięto maksymalną liczbę ulubionych lokalizacji (10)');
      }
      setTimeout(() => setError(null), 3000);
    }
  };

  const handleRemoveFromFavorites = () => {
    if (!currentLocation) return;
    
    const favoriteId = favorites.getFavoriteId(currentLocation);
    if (favoriteId) {
      favorites.removeFavorite(favoriteId);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary">WeatherLook</h1>
              <span className="ml-2 text-sm text-gray-500">Aplikacja Pogodowa</span>
              {API_CONFIG.IS_DEMO && (
                <span className="ml-3 px-2 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                  DEMO MODE
                </span>
              )}
            </div>
            
            {/* Geolocation button */}
            <button
              onClick={handleGeolocationClick}
              disabled={geolocation.loading || !geolocation.supported}
              className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {geolocation.loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              ) : (
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              )}
              Moja lokalizacja
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search section */}
        <div className="mb-8">
          <LocationSearch
            onLocationSelect={handleLocationSelect}
            className="max-w-2xl mx-auto"
          />
        </div>

        {/* Demo mode notice */}
        {API_CONFIG.IS_DEMO && (
          <div className="mb-6 max-w-4xl mx-auto">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex">
                <svg className="w-5 h-5 text-orange-400 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h3 className="text-sm font-medium text-orange-800">Tryb demonstracyjny</h3>
                  <div className="mt-2 text-sm text-orange-700">
                    <p>Aplikacja działa z przykładowymi danymi pogodowymi. Aby używać prawdziwych danych:</p>
                    <ol className="mt-2 ml-4 list-decimal">
                      <li>Pobierz darmowy klucz API z <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="underline font-medium">OpenWeatherMap</a></li>
                      <li>Dodaj klucz do pliku <code className="bg-orange-100 px-1 rounded">.env.local</code></li>
                      <li>Uruchom aplikację ponownie</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error display */}
        {(error || geolocation.error) && (
          <div className="mb-6 max-w-2xl mx-auto">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex">
                <svg className="w-5 h-5 text-red-400 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h3 className="text-sm font-medium text-red-800">Wystąpił błąd</h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>{error || geolocation.error}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <span className="ml-3 text-lg text-gray-600">Ładowanie danych pogodowych...</span>
          </div>
        )}

        {/* Weather content */}
        {!loading && weatherData && currentLocation && (
          <>
            {/* Current weather and favorites section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <div className="lg:col-span-2">
                <CurrentWeather
                  weather={weatherData.current}
                  location={currentLocation}
                />
                
                {/* Add/Remove favorite button */}
                <div className="mt-4 flex justify-end">
                  {favorites.isFavorite(currentLocation) ? (
                    <button
                      onClick={handleRemoveFromFavorites}
                      className="flex items-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
                    >
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                      Usuń z ulubionych
                    </button>
                  ) : (
                    <button
                      onClick={handleAddToFavorites}
                      className="flex items-center px-4 py-2 bg-accent text-white rounded-lg hover:bg-orange-600 transition-colors duration-200"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      Dodaj do ulubionych
                    </button>
                  )}
                </div>
              </div>
              
              <div>
                <FavoriteLocations
                  favorites={favorites.favorites}
                  onLocationSelect={handleLocationSelect}
                  onRemoveFavorite={favorites.removeFavorite}
                />
              </div>
            </div>

            {/* Forecasts */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
              <WeatherForecast forecast={weatherData.daily} />
              <HourlyForecast hourlyData={weatherData.hourly} />
            </div>

            {/* Weekly Temperature Chart - Full Width */}
            <div className="mb-8">
              <WeeklyTemperatureChart dailyData={weatherData.daily} />
            </div>

            {/* Map */}
            <div className="mb-8">
              <WeatherMap
                location={currentLocation}
                onLocationSelect={handleLocationSelect}
              />
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500">
            <p>&copy; 2025 WeatherLook. Dane pogodowe dostarczane przez OpenWeatherMap.</p>
            <p className="mt-2 text-sm">
              Stworzone podczas szkolenia AI dla BGK
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <WeatherProvider>
      <AppContent />
    </WeatherProvider>
  );
}

export default App;
