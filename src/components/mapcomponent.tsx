import { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, Crosshair, AlertTriangle } from 'lucide-react';

interface MapComponentProps {
  from?: string;
  to?: string;
  route?: any;
  showCurrentLocation?: boolean;
  onLocationUpdate?: (location: { lat: number; lng: number }) => void;
}

export default function MapComponent({ 
  from, 
  to, 
  route, 
  showCurrentLocation = true,
  onLocationUpdate 
}: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState<string>('');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  // Bacolod City coordinates as fallback
  const bacolodCenter = { lat: 10.6770, lng: 122.9547 };

  // Get user's current location
  useEffect(() => {
    if (!showCurrentLocation) return;

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by this browser.');
      setCurrentLocation(bacolodCenter);
      return;
    }

    setIsLoadingLocation(true);

    const options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 60000
    };

    const success = (position: GeolocationPosition) => {
      const location = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };
      setCurrentLocation(location);
      setLocationError('');
      setIsLoadingLocation(false);
      onLocationUpdate?.(location);
    };

    const error = (err: GeolocationPositionError) => {
      console.error('Geolocation error:', err);
      setIsLoadingLocation(false);
      switch (err.code) {
        case err.PERMISSION_DENIED:
          setLocationError('Location access denied. Using Bacolod City center.');
          break;
        case err.POSITION_UNAVAILABLE:
          setLocationError('Location information unavailable. Using Bacolod City center.');
          break;
        case err.TIMEOUT:
          setLocationError('Location request timed out. Using Bacolod City center.');
          break;
        default:
          setLocationError('Location error. Using Bacolod City center.');
          break;
      }
      // Use Bacolod as fallback
      setCurrentLocation(bacolodCenter);
      onLocationUpdate?.(bacolodCenter);
    };

    // Get initial position
    navigator.geolocation.getCurrentPosition(success, error, options);

    // Watch position for real-time updates
    const watchId = navigator.geolocation.watchPosition(success, error, options);

    return () => {
      if (watchId) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, [showCurrentLocation, onLocationUpdate]);

  const centerOnCurrentLocation = () => {
    if (currentLocation) {
      // Smooth scroll to center the map view on current location
      console.log('Centering on location:', currentLocation);
    }
  };

  // Popular destinations in Bacolod
  const destinations = [
    { name: 'SM City Bacolod', lat: 10.6759, lng: 122.9584, icon: '🏬' },
    { name: 'Capitol Park and Lagoon', lat: 10.6740, lng: 122.9543, icon: '🏛️' },
    { name: 'Robinsons Place Bacolod', lat: 10.6892, lng: 122.9737, icon: '🏬' },
    { name: 'Bacolod Public Plaza', lat: 10.6767, lng: 122.9515, icon: '🏛️' },
    { name: 'University of St. La Salle', lat: 10.7008, lng: 122.9537, icon: '🎓' },
    { name: 'Bacolod-Silay Airport', lat: 10.7764, lng: 123.0147, icon: '✈️' }
  ];

  return (
    <div className="relative w-full h-full bg-gray-800 rounded-lg overflow-hidden">
      {/* Map Display */}
      <div className="absolute inset-0">
        {/* Background Map Visualization */}
        <div className="w-full h-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 relative">
          {/* Grid Pattern to simulate map */}
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full" style={{
              backgroundImage: `
                linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }} />
          </div>

          {/* Current Location Marker */}
          {currentLocation && (
            <div 
              className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
              style={{
                left: '50%',
                top: '50%'
              }}
            >
              <div className="relative">
                {/* Pulsing circle */}
                <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-75 w-6 h-6" />
                {/* Main marker */}
                <div className="relative bg-blue-600 rounded-full w-6 h-6 border-2 border-white shadow-lg flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
                {/* Accuracy circle */}
                <div className="absolute inset-0 border-2 border-blue-400 rounded-full opacity-30 w-16 h-16 -translate-x-5 -translate-y-5" />
              </div>
            </div>
          )}

          {/* Destination Markers */}
          {destinations.map((dest, index) => (
            <div
              key={index}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
              style={{
                left: `${20 + (index % 3) * 30}%`,
                top: `${20 + Math.floor(index / 3) * 25}%`
              }}
            >
              <div className="bg-green-600 rounded-full w-8 h-8 border-2 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold hover:scale-110 transition-transform cursor-pointer"
                   title={dest.name}>
                {dest.icon}
              </div>
            </div>
          ))}

          {/* Route Lines */}
          <svg className="absolute inset-0 w-full h-full z-5">
            {/* Jeepney Route 1 */}
            <path
              d="M 100 200 Q 250 150 400 250 Q 550 300 700 200"
              stroke="#f59e0b"
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
            {/* Jeepney Route 2 */}
            <path
              d="M 150 300 Q 300 250 450 350 Q 600 400 750 300"
              stroke="#ef4444"
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
            {/* Bus Route */}
            <path
              d="M 50 150 Q 200 100 350 200 Q 500 250 650 150"
              stroke="#10b981"
              strokeWidth="4"
              fill="none"
              strokeDasharray="8,4"
            />
          </svg>

          {/* Map Labels */}
          <div className="absolute top-4 left-4 bg-gray-900/80 backdrop-blur text-white px-3 py-2 rounded-lg text-sm">
            📍 Bacolod City Transit Map
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-gray-900/80 backdrop-blur text-white p-3 rounded-lg text-xs space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span>Your Location</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <span>Destinations</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-0.5 bg-yellow-500"></div>
              <span>Jeepney Routes</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-0.5 bg-green-500"></div>
              <span>Bus Routes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {isLoadingLocation && (
        <div className="absolute inset-0 bg-gray-800/50 flex items-center justify-center z-30">
          <div className="text-center space-y-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto"></div>
            <p className="text-gray-300">Getting your location...</p>
          </div>
        </div>
      )}

      {/* Location Error */}
      {locationError && (
        <div className="absolute top-4 left-4 right-4 bg-yellow-600/90 backdrop-blur border border-yellow-500 text-white rounded-lg p-3 z-30">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4" />
            <p className="text-sm">{locationError}</p>
          </div>
        </div>
      )}

      {/* Current Location Button */}
      <button
        onClick={centerOnCurrentLocation}
        className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-colors z-20"
        title="Center on current location"
      >
        <Crosshair className="w-5 h-5" />
      </button>

      {/* Location Info */}
      {currentLocation && (
        <div className="absolute top-4 right-4 bg-gray-900/80 backdrop-blur text-white rounded-lg p-3 z-20">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-blue-400" />
            <div>
              <p className="text-sm font-medium">GPS Location</p>
              <p className="text-xs text-gray-300">
                {currentLocation.lat.toFixed(4)}, {currentLocation.lng.toFixed(4)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}