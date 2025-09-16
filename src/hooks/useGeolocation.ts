import { useState, useCallback } from 'react';
import { Location } from '../types/weather';
import { weatherApi } from '../services/weatherApi';

interface GeolocationState {
  location: Location | null;
  loading: boolean;
  error: string | null;
  supported: boolean;
}

interface UseGeolocationReturn extends GeolocationState {
  getCurrentLocation: () => Promise<void>;
  clearError: () => void;
}

export const useGeolocation = (): UseGeolocationReturn => {
  const [state, setState] = useState<GeolocationState>({
    location: null,
    loading: false,
    error: null,
    supported: 'geolocation' in navigator,
  });

  const getCurrentLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setState(prev => ({
        ...prev,
        error: 'Geolokalizacja nie jest obsługiwana przez tę przeglądarkę',
        supported: false,
      }));
      return;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          resolve,
          reject,
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000, // 5 minutes
          }
        );
      });

      const { latitude, longitude } = position.coords;

      // Get location name from coordinates
      const locationData = await weatherApi.getLocationFromCoords(latitude, longitude);
      
      if (locationData) {
        setState(prev => ({
          ...prev,
          location: locationData,
          loading: false,
          error: null,
        }));
      } else {
        // Fallback if reverse geocoding fails
        const fallbackLocation: Location = {
          name: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
          country: 'Unknown',
          lat: latitude,
          lon: longitude,
        };
        
        setState(prev => ({
          ...prev,
          location: fallbackLocation,
          loading: false,
          error: null,
        }));
      }
    } catch (error) {
      let errorMessage = 'Nie udało się pobrać lokalizacji';
      
      if (error instanceof GeolocationPositionError) {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Dostęp do lokalizacji został odrzucony. Sprawdź ustawienia przeglądarki.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Lokalizacja jest niedostępna. Spróbuj ponownie później.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Przekroczono czas oczekiwania na lokalizację. Spróbuj ponownie.';
            break;
        }
      }

      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
    }
  }, []);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    getCurrentLocation,
    clearError,
  };
};
