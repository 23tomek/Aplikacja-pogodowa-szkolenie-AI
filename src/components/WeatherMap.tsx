import React, { useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { Location } from '../types/weather';
import { MAP_CONFIG, API_CONFIG } from '../config/api';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface WeatherMapProps {
  location: Location | null;
  onLocationSelect: (location: Location) => void;
  className?: string;
}

interface MapClickHandlerProps {
  onLocationSelect: (location: Location) => void;
}

const MapClickHandler: React.FC<MapClickHandlerProps> = ({ onLocationSelect }) => {
  useMapEvents({
    click: async (e) => {
      const { lat, lng } = e.latlng;
      // Create a temporary location object
      const clickedLocation: Location = {
        name: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
        country: 'Unknown',
        lat,
        lon: lng,
      };
      onLocationSelect(clickedLocation);
    },
  });
  return null;
};

const WeatherMap: React.FC<WeatherMapProps> = ({
  location,
  onLocationSelect,
  className = "",
}) => {
  const [activeLayer, setActiveLayer] = useState<string>('none');
  const [weatherLayer, setWeatherLayer] = useState<L.TileLayer | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  const center: [number, number] = location ? [location.lat, location.lon] : [52.2297, 21.0122]; // Default to Warsaw

  // Weather layer options
  const weatherLayers = [
    { key: 'none', name: 'Brak warstwy', layer: null, color: 'bg-gray-100', description: 'Tylko mapa' },
    { key: 'temp_new', name: 'Temperatura', layer: MAP_CONFIG.WEATHER_LAYERS.TEMPERATURE, color: 'bg-red-100 text-red-700', description: 'Rozkład temperatury' },
    { key: 'precipitation_new', name: 'Deszcz', layer: MAP_CONFIG.WEATHER_LAYERS.PRECIPITATION, color: 'bg-blue-100 text-blue-700', description: 'Intensywność opadów' },
    { key: 'clouds_new', name: 'Chmury', layer: MAP_CONFIG.WEATHER_LAYERS.CLOUDS, color: 'bg-gray-100 text-gray-700', description: 'Pokrywa chmur' },
    { key: 'pressure_new', name: 'Ciśnienie', layer: MAP_CONFIG.WEATHER_LAYERS.PRESSURE, color: 'bg-purple-100 text-purple-700', description: 'Ciśnienie atmosferyczne' },
    { key: 'wind_new', name: 'Wiatr', layer: MAP_CONFIG.WEATHER_LAYERS.WIND, color: 'bg-green-100 text-green-700', description: 'Prędkość i kierunek wiatru' },
  ];

  // Handle weather layer change
  const handleLayerChange = (layerKey: string) => {
    const map = mapRef.current;
    if (!map) return;

    // Remove existing weather layer
    if (weatherLayer) {
      map.removeLayer(weatherLayer);
      setWeatherLayer(null);
    }

    // Add new weather layer if not 'none'
    if (layerKey !== 'none') {
      const selectedLayer = weatherLayers.find(l => l.key === layerKey);
      if (selectedLayer?.layer) {
        const newLayer = L.tileLayer(
          `https://tile.openweathermap.org/map/${selectedLayer.layer}/{z}/{x}/{y}.png?appid=${API_CONFIG.API_KEY}`,
          {
            attribution: 'Weather data © OpenWeatherMap',
            opacity: 0.6,
            maxZoom: 18,
          }
        );
        newLayer.addTo(map);
        setWeatherLayer(newLayer);
      }
    }

    setActiveLayer(layerKey);
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg overflow-hidden ${className}`}>
      <div className="p-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h3 className="text-xl font-bold text-gray-900">
            Mapa pogodowa
          </h3>
          
          {/* Weather layer selector */}
          <div className="flex flex-wrap gap-2">
            {weatherLayers.map((layer) => (
              <button
                key={layer.key}
                onClick={() => handleLayerChange(layer.key)}
                className={`px-3 py-2 text-sm rounded-lg font-medium transition-all duration-200 border ${
                  activeLayer === layer.key
                    ? 'bg-primary text-white border-primary shadow-md'
                    : `${layer.color} border-gray-200 hover:shadow-sm`
                }`}
                title={layer.description}
              >
                <div className="flex items-center space-x-2">
                  <span>{layer.name}</span>
                  {activeLayer === layer.key && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative">
        <MapContainer
          center={center}
          zoom={MAP_CONFIG.DEFAULT_ZOOM}
          style={{ height: '400px', width: '100%' }}
          ref={mapRef}
          className="z-0"
        >
          <TileLayer
            url={MAP_CONFIG.TILE_URL}
            attribution={MAP_CONFIG.ATTRIBUTION}
          />
          
          <MapClickHandler onLocationSelect={onLocationSelect} />
          
          {location && (
            <Marker position={[location.lat, location.lon]}>
              <Popup>
                <div className="text-center">
                  <div className="font-semibold">{location.name}</div>
                  <div className="text-sm text-gray-600">{location.country}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {location.lat.toFixed(4)}, {location.lon.toFixed(4)}
                  </div>
                </div>
              </Popup>
            </Marker>
          )}
        </MapContainer>

        {/* Map instructions and active layer info */}
        <div className="absolute bottom-4 left-4 bg-white bg-opacity-95 rounded-lg p-3 text-sm text-gray-600 max-w-xs shadow-lg">
          <div className="flex items-center mb-2">
            <svg className="w-4 h-4 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">Instrukcja:</span>
          </div>
          <p className="mb-3">Kliknij w dowolne miejsce na mapie, aby sprawdzić pogodę w tej lokalizacji.</p>
          
          {activeLayer !== 'none' && (
            <div className="border-t pt-2">
              <div className="flex items-center mb-1">
                <div className={`w-3 h-3 rounded mr-2 ${weatherLayers.find(l => l.key === activeLayer)?.color?.split(' ')[0] || 'bg-primary'}`}></div>
                <span className="font-medium">Aktywna warstwa:</span>
              </div>
              <p className="text-xs">
                {weatherLayers.find(l => l.key === activeLayer)?.description}
              </p>
            </div>
          )}
        </div>

        {/* Weather layer legend */}
        {activeLayer !== 'none' && (
          <div className="absolute bottom-4 right-4 bg-white bg-opacity-95 rounded-lg p-3 text-xs shadow-lg">
            <div className="font-medium mb-2 text-gray-700">Legenda</div>
            {activeLayer === 'temp_new' && (
              <div className="space-y-1">
                <div className="flex items-center"><div className="w-4 h-2 bg-blue-500 mr-2"></div>Zimno</div>
                <div className="flex items-center"><div className="w-4 h-2 bg-green-500 mr-2"></div>Umiarkowanie</div>
                <div className="flex items-center"><div className="w-4 h-2 bg-yellow-500 mr-2"></div>Ciepło</div>
                <div className="flex items-center"><div className="w-4 h-2 bg-red-500 mr-2"></div>Gorąco</div>
              </div>
            )}
            {activeLayer === 'precipitation_new' && (
              <div className="space-y-1">
                <div className="flex items-center"><div className="w-4 h-2 bg-blue-200 mr-2"></div>Słaby deszcz</div>
                <div className="flex items-center"><div className="w-4 h-2 bg-blue-400 mr-2"></div>Umiarkowany</div>
                <div className="flex items-center"><div className="w-4 h-2 bg-blue-600 mr-2"></div>Silny</div>
                <div className="flex items-center"><div className="w-4 h-2 bg-blue-800 mr-2"></div>Bardzo silny</div>
              </div>
            )}
            {activeLayer === 'wind_new' && (
              <div className="space-y-1">
                <div className="flex items-center"><div className="w-4 h-2 bg-green-200 mr-2"></div>Słaby wiatr</div>
                <div className="flex items-center"><div className="w-4 h-2 bg-green-400 mr-2"></div>Umiarkowany</div>
                <div className="flex items-center"><div className="w-4 h-2 bg-green-600 mr-2"></div>Silny</div>
                <div className="flex items-center"><div className="w-4 h-2 bg-green-800 mr-2"></div>Bardzo silny</div>
              </div>
            )}
            {(activeLayer === 'clouds_new' || activeLayer === 'pressure_new') && (
              <div className="space-y-1">
                <div className="flex items-center"><div className="w-4 h-2 bg-gray-200 mr-2"></div>Niskie</div>
                <div className="flex items-center"><div className="w-4 h-2 bg-gray-400 mr-2"></div>Umiarkowane</div>
                <div className="flex items-center"><div className="w-4 h-2 bg-gray-600 mr-2"></div>Wysokie</div>
                <div className="flex items-center"><div className="w-4 h-2 bg-gray-800 mr-2"></div>Bardzo wysokie</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherMap;
