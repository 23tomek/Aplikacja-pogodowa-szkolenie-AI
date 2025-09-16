import React from 'react';
import { FavoriteLocation, Location } from '../types/weather';

interface FavoriteLocationsProps {
  favorites: FavoriteLocation[];
  onLocationSelect: (location: Location) => void;
  onRemoveFavorite: (id: string) => void;
  className?: string;
}

const FavoriteLocations: React.FC<FavoriteLocationsProps> = ({
  favorites,
  onLocationSelect,
  onRemoveFavorite,
  className = "",
}) => {
  if (favorites.length === 0) {
    return (
      <div className={`bg-white rounded-2xl shadow-lg overflow-hidden ${className}`}>
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Ulubione lokalizacje
          </h3>
          <div className="text-center py-8">
            <svg className="w-12 h-12 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <p className="text-gray-500 mb-2">Brak ulubionych lokalizacji</p>
            <p className="text-sm text-gray-400">
              Dodaj lokalizacje do ulubionych, aby szybko sprawdzać w nich pogodę
            </p>
          </div>
        </div>
      </div>
    );
  }

  const handleLocationClick = (favorite: FavoriteLocation) => {
    const location: Location = {
      name: favorite.name,
      country: favorite.country,
      lat: favorite.lat,
      lon: favorite.lon,
    };
    onLocationSelect(location);
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg overflow-hidden ${className}`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">
            Ulubione lokalizacje
          </h3>
          <span className="text-sm text-gray-500">
            {favorites.length}/10
          </span>
        </div>

        <div className="space-y-3">
          {favorites.map((favorite) => (
            <div
              key={favorite.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
            >
              <button
                onClick={() => handleLocationClick(favorite)}
                className="flex-1 flex items-center text-left group"
              >
                <div className="flex-shrink-0 mr-3">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 group-hover:text-primary transition-colors duration-200">
                    {favorite.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {favorite.country}
                  </div>
                </div>
                <div className="flex-shrink-0 text-right">
                  <div className="text-xs text-gray-400">
                    Dodano: {favorite.addedAt.toLocaleDateString('pl-PL', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                </div>
              </button>

              <button
                onClick={() => onRemoveFavorite(favorite.id)}
                className="ml-3 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                title="Usuń z ulubionych"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Quick access info */}
        <div className="mt-6 p-3 bg-blue-50 rounded-lg">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-sm text-blue-700">
              <p className="font-medium mb-1">Szybki dostęp</p>
              <p>Kliknij na lokalizację, aby natychmiast sprawdzić w niej pogodę.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FavoriteLocations;
