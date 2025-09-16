import { useState, useEffect, useCallback } from 'react';
import { FavoriteLocation, Location } from '../types/weather';

const FAVORITES_STORAGE_KEY = 'weatherlook-favorites';
const MAX_FAVORITES = 10;

interface UseFavoritesReturn {
  favorites: FavoriteLocation[];
  addFavorite: (location: Location) => boolean;
  removeFavorite: (id: string) => void;
  isFavorite: (location: Location) => boolean;
  getFavoriteId: (location: Location) => string | null;
  clearAllFavorites: () => void;
}

export const useFavorites = (): UseFavoritesReturn => {
  const [favorites, setFavorites] = useState<FavoriteLocation[]>([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (stored) {
        const parsedFavorites: FavoriteLocation[] = JSON.parse(stored);
        // Convert addedAt strings back to Date objects
        const favoritesWithDates = parsedFavorites.map(fav => ({
          ...fav,
          addedAt: new Date(fav.addedAt),
        }));
        setFavorites(favoritesWithDates);
      }
    } catch (error) {
      console.error('Error loading favorites from localStorage:', error);
    }
  }, []);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error('Error saving favorites to localStorage:', error);
    }
  }, [favorites]);

  // Generate unique ID for location
  const generateLocationId = (location: Location): string => {
    return `${location.lat.toFixed(4)}-${location.lon.toFixed(4)}`;
  };

  // Check if location is already in favorites
  const isFavorite = useCallback((location: Location): boolean => {
    const id = generateLocationId(location);
    return favorites.some(fav => fav.id === id);
  }, [favorites]);

  // Get favorite ID for location
  const getFavoriteId = useCallback((location: Location): string | null => {
    const id = generateLocationId(location);
    return favorites.some(fav => fav.id === id) ? id : null;
  }, [favorites]);

  // Add location to favorites
  const addFavorite = useCallback((location: Location): boolean => {
    // Check if already in favorites
    if (isFavorite(location)) {
      return false;
    }

    // Check if max limit reached
    if (favorites.length >= MAX_FAVORITES) {
      return false;
    }

    const newFavorite: FavoriteLocation = {
      id: generateLocationId(location),
      name: location.name,
      country: location.country,
      lat: location.lat,
      lon: location.lon,
      addedAt: new Date(),
    };

    setFavorites(prev => [...prev, newFavorite]);
    return true;
  }, [favorites.length, isFavorite]);

  // Remove favorite by ID
  const removeFavorite = useCallback((id: string) => {
    setFavorites(prev => prev.filter(fav => fav.id !== id));
  }, []);

  // Clear all favorites
  const clearAllFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    getFavoriteId,
    clearAllFavorites,
  };
};
