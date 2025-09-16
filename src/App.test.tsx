import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// Mock the geolocation API
const mockGeolocation = {
  getCurrentPosition: jest.fn(),
  watchPosition: jest.fn(),
};

Object.defineProperty(global.navigator, 'geolocation', {
  value: mockGeolocation,
  writable: true,
});

// Mock Leaflet
jest.mock('leaflet', () => ({
  Icon: {
    Default: {
      prototype: {},
      mergeOptions: jest.fn(),
    },
  },
  tileLayer: jest.fn(() => ({
    addTo: jest.fn(),
  })),
}));

// Mock react-leaflet components
jest.mock('react-leaflet', () => ({
  MapContainer: ({ children }: any) => <div data-testid="map-container">{children}</div>,
  TileLayer: () => <div data-testid="tile-layer" />,
  Marker: ({ children }: any) => <div data-testid="marker">{children}</div>,
  Popup: ({ children }: any) => <div data-testid="popup">{children}</div>,
  useMapEvents: () => null,
}));

describe('WeatherLook App', () => {
  test('renders WeatherLook header', () => {
    render(<App />);
    const headerElement = screen.getByText(/WeatherLook/i);
    expect(headerElement).toBeInTheDocument();
  });

  test('renders search input', () => {
    render(<App />);
    const searchInput = screen.getByPlaceholderText(/Wyszukaj miasto/i);
    expect(searchInput).toBeInTheDocument();
  });

  test('renders geolocation button', () => {
    render(<App />);
    const geoButton = screen.getByText(/Moja lokalizacja/i);
    expect(geoButton).toBeInTheDocument();
  });

  test('shows loading state initially', () => {
    render(<App />);
    const loadingElement = screen.getByText(/Ładowanie danych pogodowych/i);
    expect(loadingElement).toBeInTheDocument();
  });
});
