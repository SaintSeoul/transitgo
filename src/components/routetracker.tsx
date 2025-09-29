import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin, Navigation, Bus, Route } from 'lucide-react';

interface Stop {
  name: string;
  lat: number;
  lng: number;
}

interface RouteInfo {
  id: string;
  name: string;
  color: string;
  fare: string;
  frequency: string;
  operatingHours: string;
  stops: Stop[];
  description: string;
}

interface RouteTrackerProps {
  route: RouteInfo;
  userLocation: {lat: number, lng: number} | null;
  onGetDirections: (routeId: string, stopName: string) => void;
  onGetRouteDirections: (routeId: string) => void;
}

export default function RouteTracker({ route, userLocation, onGetDirections, onGetRouteDirections }: RouteTrackerProps) {
  const [expandedStops, setExpandedStops] = useState(false);

  // Calculate distance between two points
  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c * 1000; // Convert to meters
  };

  // Find nearest stop
  const findNearestStop = () => {
    if (!userLocation) return null;
    
    let nearestStop = null;
    let minDistance = Infinity;
    
    route.stops.forEach((stop) => {
      const distance = calculateDistance(stop.lat, stop.lng, userLocation.lat, userLocation.lng);
      if (distance < minDistance) {
        minDistance = distance;
        nearestStop = { ...stop, distance };
      }
    });
    
    return nearestStop;
  };

  const nearestStop = findNearestStop();

  return (
    <Card className="bg-gray-800/60 backdrop-blur-sm border-gray-700">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div 
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: route.color }}
            />
            <CardTitle className="text-white">{route.name}</CardTitle>
          </div>
          <Badge variant="secondary" className="bg-green-600/20 text-green-400 border-green-600/30">
            {route.fare}
          </Badge>
        </div>
        <p className="text-sm text-gray-400">{route.description}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Route Info */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center">
            <Clock className="w-4 h-4 text-gray-400 mr-2" />
            <span className="text-gray-300">Every {route.frequency}</span>
          </div>
          <span className="text-gray-400">{route.operatingHours}</span>
        </div>

        {/* Nearest Stop Info */}
        {nearestStop && (
          <div className="p-3 bg-blue-600/10 rounded-lg border border-blue-600/20">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center">
                  <Navigation className="w-4 h-4 text-blue-400 mr-2" />
                  <span className="text-sm text-blue-400 font-medium">
                    Nearest: {nearestStop.name}
                  </span>
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  {nearestStop.distance < 1000 
                    ? `${Math.round(nearestStop.distance)}m away`
                    : `${(nearestStop.distance / 1000).toFixed(1)}km away`
                  }
                </div>
              </div>
              <Button
                size="sm"
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => onGetDirections(route.id, nearestStop.name)}
              >
                <Navigation className="w-3 h-3 mr-1" />
                Directions
              </Button>
            </div>
          </div>
        )}

        {/* Route Stops */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-white text-sm flex items-center">
              <MapPin className="w-4 h-4 mr-2" />
              Route Stops ({route.stops.length})
            </h4>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setExpandedStops(!expandedStops)}
              className="text-xs border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              {expandedStops ? 'Hide' : 'Show'} All
            </Button>
          </div>

          {/* First and Last Stop Always Visible */}
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 rounded text-sm bg-green-600/10 border border-green-600/20">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="text-gray-300">{route.stops[0].name}</span>
                <Badge variant="secondary" className="bg-green-600/20 text-green-400 text-xs">
                  Start
                </Badge>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="text-xs border-gray-600 text-gray-300 hover:bg-gray-700"
                onClick={() => onGetDirections(route.id, route.stops[0].name)}
              >
                <Navigation className="w-3 h-3 mr-1" />
                Go
              </Button>
            </div>

            {expandedStops && route.stops.slice(1, -1).map((stop, index) => (
              <div 
                key={index + 1} 
                className={`flex items-center justify-between p-2 rounded text-sm transition-colors ${
                  nearestStop && stop.name === nearestStop.name 
                    ? 'bg-blue-600/10 border border-blue-600/20' 
                    : 'hover:bg-gray-700/30'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gray-500 rounded-full" />
                  <span className="text-gray-300">{stop.name}</span>
                  {nearestStop && stop.name === nearestStop.name && (
                    <Badge variant="secondary" className="bg-blue-600/20 text-blue-400 text-xs">
                      Nearest
                    </Badge>
                  )}
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs border-gray-600 text-gray-300 hover:bg-gray-700"
                  onClick={() => onGetDirections(route.id, stop.name)}
                >
                  <Navigation className="w-3 h-3 mr-1" />
                  Go
                </Button>
              </div>
            ))}

            <div className="flex items-center justify-between p-2 rounded text-sm bg-red-600/10 border border-red-600/20">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full" />
                <span className="text-gray-300">{route.stops[route.stops.length - 1].name}</span>
                <Badge variant="secondary" className="bg-red-600/20 text-red-400 text-xs">
                  End
                </Badge>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="text-xs border-gray-600 text-gray-300 hover:bg-gray-700"
                onClick={() => onGetDirections(route.id, route.stops[route.stops.length - 1].name)}
              >
                <Navigation className="w-3 h-3 mr-1" />
                Go
              </Button>
            </div>
          </div>
        </div>

        {/* Main Action Buttons */}
        <div className="flex space-x-2 pt-2 border-t border-gray-700">
          <Button 
            size="sm" 
            className="flex-1 bg-green-600 hover:bg-green-700"
            onClick={() => onGetRouteDirections(route.id)}
          >
            <Route className="w-4 h-4 mr-2" />
            View Full Route
          </Button>
          {nearestStop && (
            <Button 
              size="sm" 
              variant="outline" 
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
              onClick={() => onGetDirections(route.id, nearestStop.name)}
            >
              <Navigation className="w-4 h-4 mr-2" />
              To Nearest
            </Button>
          )}
        </div>

        {/* Route Info */}
        <div className="flex items-center justify-center pt-2 text-xs text-gray-400">
          <Bus className="w-3 h-3 mr-1" />
          <span>Click any button to open Google Maps with directions</span>
        </div>
      </CardContent>
    </Card>
  );
}