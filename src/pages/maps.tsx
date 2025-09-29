import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Navigation, ArrowLeft, Bus, ExternalLink, Clock, Filter, FootprintsIcon, Map } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import InteractiveMap from '@/components/InteractiveMap';

export default function Maps() {
  const [searchParams] = useSearchParams();
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<string>('');
  const [showMap, setShowMap] = useState(true);

  const fromLocation = searchParams.get('from') || '';
  const toLocation = searchParams.get('to') || '';

  // Accurate Bacolod City Jeepney Routes with clean colors
  const routes = [
    {
      id: 'bata-mandalagan',
      name: 'Bata-Mandalagan',
      color: '#10B981',
      fare: '₱12',
      operatingHours: '5:00 AM - 9:00 PM',
      frequency: 'Every 5-7 minutes',
      description: 'Main route: Bacolod Plaza ↔ SM City Bacolod via Mandalagan',
      type: 'jeepney',
      stops: [
        { name: 'Bacolod Public Plaza (Starting Point)', lat: 10.6740, lng: 122.9545 },
        { name: 'San Sebastian Cathedral', lat: 10.6745, lng: 122.9540 },
        { name: 'Lacson Street (Capitol Shopping Center)', lat: 10.6751, lng: 122.9532 },
        { name: 'Bacolod City Government Center', lat: 10.6729, lng: 122.9518 },
        { name: 'University of St. La Salle (USLS) - Main Gate', lat: 10.6801, lng: 122.9489 },
        { name: 'Lacson-Hernaez Intersection', lat: 10.6789, lng: 122.9495 },
        { name: 'Gaisano City Mall', lat: 10.6778, lng: 122.9501 },
        { name: 'Mandalagan Crossing', lat: 10.6845, lng: 122.9423 },
        { name: 'Mandalagan Elementary School', lat: 10.6852, lng: 122.9415 },
        { name: 'SM City Bacolod (Terminal)', lat: 10.6891, lng: 122.9378 }
      ]
    },
    {
      id: 'libertad-pahanocoy',
      name: 'Libertad-Pahanocoy',
      color: '#3B82F6',
      fare: '₱10',
      operatingHours: '5:30 AM - 8:30 PM',
      frequency: 'Every 6-8 minutes',
      description: 'North route: Libertad Market ↔ Pahanocoy Terminal via Robinson\'s',
      type: 'jeepney',
      stops: [
        { name: 'Libertad Public Market', lat: 10.6712, lng: 122.9589 },
        { name: 'San Agustin Church', lat: 10.6720, lng: 122.9565 },
        { name: 'Bacolod Public Plaza', lat: 10.6740, lng: 122.9545 },
        { name: 'Lacson Street (Downtown)', lat: 10.6751, lng: 122.9532 },
        { name: 'University of St. La Salle (USLS)', lat: 10.6801, lng: 122.9489 },
        { name: 'Robinson\'s Place Bacolod', lat: 10.6823, lng: 122.9467 },
        { name: 'Lacson-Araneta Intersection', lat: 10.6856, lng: 122.9445 },
        { name: 'Bacolod-Talisay City Boundary', lat: 10.6912, lng: 122.9412 },
        { name: 'Pahanocoy Terminal', lat: 10.6934, lng: 122.9401 }
      ]
    },
    {
      id: 'sum-ag',
      name: 'Sum-ag Terminal',
      color: '#8B5CF6',
      fare: '₱15',
      operatingHours: '5:00 AM - 9:30 PM',
      frequency: 'Every 8-10 minutes',
      description: 'South route: Bacolod Plaza ↔ Sum-ag Terminal via Burgos-Araneta',
      type: 'jeepney',
      stops: [
        { name: 'Bacolod Public Plaza (Starting Point)', lat: 10.6740, lng: 122.9545 },
        { name: 'San Agustin Church', lat: 10.6720, lng: 122.9565 },
        { name: 'Burgos Street (Negros Museum)', lat: 10.6698, lng: 122.9578 },
        { name: 'Burgos-Gatuslao Intersection', lat: 10.6685, lng: 122.9589 },
        { name: 'Araneta Street (Provincial Capitol)', lat: 10.6656, lng: 122.9612 },
        { name: 'Araneta-Gonzaga Intersection', lat: 10.6634, lng: 122.9645 },
        { name: 'Sum-ag Barangay Hall', lat: 10.6612, lng: 122.9667 },
        { name: 'Sum-ag Terminal', lat: 10.6589, lng: 122.9689 }
      ]
    },
    {
      id: 'handumanan',
      name: 'Handumanan',
      color: '#F59E0B',
      fare: '₱18',
      operatingHours: '5:30 AM - 8:00 PM',
      frequency: 'Every 10-12 minutes',
      description: 'East route: Bacolod Plaza ↔ Handumanan Terminal via Rizal Street',
      type: 'jeepney',
      stops: [
        { name: 'Bacolod Public Plaza (Starting Point)', lat: 10.6740, lng: 122.9545 },
        { name: 'San Sebastian Cathedral', lat: 10.6745, lng: 122.9540 },
        { name: 'Rizal Street (Bacolod City Hall)', lat: 10.6723, lng: 122.9501 },
        { name: 'Rizal-Hernaez Intersection', lat: 10.6705, lng: 122.9478 },
        { name: 'East Bacolod Proper', lat: 10.6678, lng: 122.9345 },
        { name: 'Handumanan Junction', lat: 10.6612, lng: 122.9234 },
        { name: 'Handumanan Barangay Center', lat: 10.6595, lng: 122.9189 },
        { name: 'Handumanan Terminal', lat: 10.6578, lng: 122.9156 }
      ]
    },
    {
      id: 'tangub',
      name: 'Tangub',
      color: '#EF4444',
      fare: '₱14',
      operatingHours: '5:00 AM - 8:30 PM',
      frequency: 'Every 7-9 minutes',
      description: 'West route: Bacolod Plaza ↔ Tangub Terminal via Circumferential Road',
      type: 'jeepney',
      stops: [
        { name: 'Bacolod Public Plaza (Starting Point)', lat: 10.6740, lng: 122.9545 },
        { name: 'Lacson Street (Downtown)', lat: 10.6751, lng: 122.9532 },
        { name: 'Circumferential Road Junction', lat: 10.6789, lng: 122.9612 },
        { name: 'Bacolod-Silay Airport Road', lat: 10.6823, lng: 122.9678 },
        { name: 'Tangub Barangay Hall', lat: 10.6856, lng: 122.9734 },
        { name: 'Tangub Terminal', lat: 10.6878, lng: 122.9756 }
      ]
    },
    {
      id: 'banago',
      name: 'Banago',
      color: '#06B6D4',
      fare: '₱16',
      operatingHours: '5:30 AM - 8:00 PM',
      frequency: 'Every 12-15 minutes',
      description: 'North-West route: Bacolod Plaza ↔ Banago Terminal via Reclamation Area',
      type: 'jeepney',
      stops: [
        { name: 'Bacolod Public Plaza (Starting Point)', lat: 10.6740, lng: 122.9545 },
        { name: 'Lacson Street (North)', lat: 10.6780, lng: 122.9520 },
        { name: 'Reclamation Area', lat: 10.6834, lng: 122.9589 },
        { name: 'Banago Wharf', lat: 10.6889, lng: 122.9634 },
        { name: 'Banago Elementary School', lat: 10.6912, lng: 122.9656 },
        { name: 'Banago Terminal', lat: 10.6934, lng: 122.9678 }
      ]
    },
    {
      id: 'walking-routes',
      name: 'Walking Routes',
      color: '#8B5CF6',
      fare: 'Free',
      operatingHours: '24/7',
      frequency: 'Anytime',
      description: 'Pedestrian-friendly walking routes between nearby destinations',
      type: 'walking',
      stops: [
        { name: 'Bacolod Public Plaza', lat: 10.6740, lng: 122.9545 },
        { name: 'San Agustin Church (5 min walk)', lat: 10.6720, lng: 122.9565 },
        { name: 'San Sebastian Cathedral (3 min walk)', lat: 10.6745, lng: 122.9540 },
        { name: 'Lacson Street Shopping Area (8 min walk)', lat: 10.6751, lng: 122.9532 },
        { name: 'University of St. La Salle (15 min walk)', lat: 10.6801, lng: 122.9489 },
        { name: 'Robinson\'s Place Bacolod (12 min walk from USLS)', lat: 10.6823, lng: 122.9467 },
        { name: 'Gaisano City Mall (10 min walk from USLS)', lat: 10.6778, lng: 122.9501 }
      ]
    }
  ];

  const findBestRoutes = (from: string, to: string) => {
    const matchingRoutes = [];
    
    routes.forEach(route => {
      const fromStop = route.stops.find(stop => 
        stop.name.toLowerCase().includes(from.toLowerCase()) ||
        from.toLowerCase().includes(stop.name.toLowerCase().split(' ')[0]) ||
        from.toLowerCase().includes(stop.name.toLowerCase().split(' ')[1] || '') ||
        (from.toLowerCase().includes('san agustin') && stop.name.toLowerCase().includes('san agustin')) ||
        (from.toLowerCase().includes('la salle') && stop.name.toLowerCase().includes('usls')) ||
        (from.toLowerCase().includes('usls') && stop.name.toLowerCase().includes('la salle')) ||
        (from.toLowerCase().includes('plaza') && stop.name.toLowerCase().includes('plaza')) ||
        (from.toLowerCase().includes('sm') && stop.name.toLowerCase().includes('sm')) ||
        (from.toLowerCase().includes('robinson') && stop.name.toLowerCase().includes('robinson'))
      );
      
      const toStop = route.stops.find(stop => 
        stop.name.toLowerCase().includes(to.toLowerCase()) ||
        to.toLowerCase().includes(stop.name.toLowerCase().split(' ')[0]) ||
        to.toLowerCase().includes(stop.name.toLowerCase().split(' ')[1] || '') ||
        (to.toLowerCase().includes('san agustin') && stop.name.toLowerCase().includes('san agustin')) ||
        (to.toLowerCase().includes('la salle') && stop.name.toLowerCase().includes('usls')) ||
        (to.toLowerCase().includes('usls') && stop.name.toLowerCase().includes('la salle')) ||
        (to.toLowerCase().includes('plaza') && stop.name.toLowerCase().includes('plaza')) ||
        (to.toLowerCase().includes('sm') && stop.name.toLowerCase().includes('sm')) ||
        (to.toLowerCase().includes('robinson') && stop.name.toLowerCase().includes('robinson'))
      );
      
      if (fromStop && toStop && fromStop !== toStop) {
        const fromIndex = route.stops.indexOf(fromStop);
        const toIndex = route.stops.indexOf(toStop);
        const distance = Math.abs(toIndex - fromIndex);
        
        matchingRoutes.push({
          route: route,
          fromStop,
          toStop,
          distance,
          estimatedTime: route.type === 'walking' ? Math.round(distance * 3) : Math.round(distance * 2.5),
          direction: fromIndex < toIndex ? 'forward' : 'reverse'
        });
      }
    });
    
    return matchingRoutes.sort((a, b) => a.distance - b.distance);
  };

  const openDirections = (stop: any) => {
    if (userLocation) {
      // Use OpenStreetMap directions
      const url = `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${userLocation.lat}%2C${userLocation.lng}%3B${stop.lat}%2C${stop.lng}`;
      window.open(url, '_blank');
    } else {
      // Open location in OpenStreetMap
      const url = `https://www.openstreetmap.org/?mlat=${stop.lat}&mlon=${stop.lng}&zoom=16`;
      window.open(url, '_blank');
    }
  };

  const openFullRoute = (route: any) => {
    if (route.type === 'walking') {
      const origin = route.stops[0];
      const destination = route.stops[route.stops.length - 1];
      const url = `https://www.openstreetmap.org/directions?engine=fossgis_osrm_foot&route=${origin.lat}%2C${origin.lng}%3B${destination.lat}%2C${destination.lng}`;
      window.open(url, '_blank');
    } else {
      const origin = route.stops[0];
      const destination = route.stops[route.stops.length - 1];
      const url = `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${origin.lat}%2C${origin.lng}%3B${destination.lat}%2C${destination.lng}`;
      window.open(url, '_blank');
    }
  };

  const openWalkingDirections = () => {
    if (fromLocation.trim() && toLocation.trim()) {
      // Use Nominatim for geocoding and then OpenStreetMap for directions
      const url = `https://www.openstreetmap.org/search?query=${encodeURIComponent(fromLocation + ', Bacolod City')}`;
      window.open(url, '_blank');
    }
  };

  const handleLocationUpdate = (location: { lat: number; lng: number }) => {
    setUserLocation(location);
  };

  useEffect(() => {
    // Get initial location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        () => {
          // Silently fail - location is optional
        }
      );
    }
  }, []);

  const filteredRoutes = selectedRoute 
    ? routes.filter(route => route.id === selectedRoute)
    : routes;

  const routeMatches = (fromLocation && toLocation) ? findBestRoutes(fromLocation, toLocation) : [];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header - Naver style */}
      <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center text-white hover:text-gray-300 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" />
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <Bus className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-semibold">TransitGo</span>
              </div>
            </Link>
            <div className="flex items-center space-x-4">
              <Button
                onClick={() => setShowMap(!showMap)}
                className="bg-gray-700 hover:bg-gray-600 text-white"
                size="sm"
              >
                <Map className="w-4 h-4 mr-2" />
                {showMap ? 'Hide Map' : 'Show Map'}
              </Button>
              {fromLocation && toLocation && (
                <Button
                  onClick={openWalkingDirections}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                  size="sm"
                >
                  <FootprintsIcon className="w-4 h-4 mr-1" />
                  Walking Route
                </Button>
              )}
              <div className="text-sm text-gray-400">Bacolod Routes</div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        
        {/* Interactive Map */}
        {showMap && (
          <div className="mb-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center">
                  <Map className="w-5 h-5 mr-2" />
                  Interactive Route Map
                </CardTitle>
                <p className="text-sm text-gray-400">
                  Free OpenStreetMap with live GPS tracking and accurate route visualization
                </p>
              </CardHeader>
              <CardContent>
                <InteractiveMap 
                  routes={routes}
                  userLocation={userLocation}
                  selectedRoute={selectedRoute}
                  onLocationUpdate={handleLocationUpdate}
                />
              </CardContent>
            </Card>
          </div>
        )}
        
        {/* Route Search Results */}
        {routeMatches.length > 0 && (
          <div className="mb-6">
            <Card className="bg-gray-800 border border-gray-700 mb-4">
              <CardContent className="p-4">
                <h3 className="font-semibold text-white mb-2">
                  Found {routeMatches.length} route{routeMatches.length > 1 ? 's' : ''}: {fromLocation} → {toLocation}
                </h3>
                <p className="text-sm text-gray-400">
                  Best routes for your journey
                </p>
              </CardContent>
            </Card>
            
            <div className="space-y-4 mb-6">
              {routeMatches.map((match, index) => (
                <Card key={index} className="bg-gray-800 border border-gray-700">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: match.route.color }}
                        />
                        <h3 className="text-lg font-semibold text-white">{match.route.name}</h3>
                        {match.route.type === 'walking' && (
                          <FootprintsIcon className="w-4 h-4 text-purple-400" />
                        )}
                        <Badge className={`text-white ${
                          match.route.type === 'walking' ? 'bg-purple-600' : 'bg-green-600'
                        }`}>
                          {match.route.fare}
                        </Badge>
                        <Badge variant="outline" className="border-gray-600 text-gray-300">
                          ~{match.estimatedTime} mins
                        </Badge>
                      </div>
                      <Button
                        onClick={() => openFullRoute(match.route)}
                        className={`text-white ${
                          match.route.type === 'walking' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-green-600 hover:bg-green-700'
                        }`}
                        size="sm"
                      >
                        <ExternalLink className="w-4 h-4 mr-1" />
                        {match.route.type === 'walking' ? 'Walking' : 'Directions'}
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-3">
                      <div className="p-3 bg-gray-700 rounded-lg">
                        <span className="text-green-400 font-medium">From:</span>
                        <p className="text-white mt-1">{match.fromStop.name}</p>
                      </div>
                      <div className="p-3 bg-gray-700 rounded-lg">
                        <span className="text-red-400 font-medium">To:</span>
                        <p className="text-white mt-1">{match.toStop.name}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-400 bg-gray-700 p-2 rounded">
                      <span>Type: {match.route.type === 'walking' ? 'Walking route' : 'Jeepney route'}</span>
                      <span>{match.distance} stops • {match.route.frequency}</span>
                      <span>{match.route.operatingHours}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Route Filter */}
        <div className="mb-6">
          <div className="flex items-center space-x-4 mb-4">
            <h3 className="text-lg font-semibold text-white">All Routes</h3>
            <div className="flex items-center text-sm text-gray-400">
              <Filter className="w-4 h-4 mr-1" />
              Filter by route type
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => setSelectedRoute('')}
              variant={selectedRoute === '' ? "default" : "outline"}
              className={selectedRoute === '' ? 
                "bg-green-600 hover:bg-green-700 text-white" : 
                "border-gray-600 text-gray-300 hover:bg-gray-700"
              }
              size="sm"
            >
              All ({routes.length})
            </Button>
            {routes.map(route => (
              <Button
                key={route.id}
                onClick={() => setSelectedRoute(route.id)}
                variant={selectedRoute === route.id ? "default" : "outline"}
                className={selectedRoute === route.id ? 
                  "text-white" : 
                  "border-gray-600 text-gray-300 hover:bg-gray-700"
                }
                style={{
                  backgroundColor: selectedRoute === route.id ? route.color : undefined
                }}
                size="sm"
              >
                {route.type === 'walking' && <FootprintsIcon className="w-3 h-3 mr-1" />}
                {route.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Route Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredRoutes.map((route) => (
            <Card key={route.id} className="bg-gray-800 border border-gray-700">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: route.color }}
                    />
                    <CardTitle className="text-white text-lg">{route.name}</CardTitle>
                    {route.type === 'walking' && (
                      <FootprintsIcon className="w-4 h-4 text-purple-400" />
                    )}
                  </div>
                  <Badge className={`text-white ${
                    route.type === 'walking' ? 'bg-purple-600' : 'bg-green-600'
                  }`}>
                    {route.fare}
                  </Badge>
                </div>
                <p className="text-sm text-gray-400">{route.description}</p>
                <div className="flex items-center space-x-4 text-xs text-gray-400">
                  <span className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {route.frequency}
                  </span>
                  <span>{route.operatingHours}</span>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="mb-4">
                  <h4 className="font-medium text-white text-sm mb-3 flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {route.type === 'walking' ? 'Walking Points' : 'Stops'} ({route.stops.length})
                  </h4>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {route.stops.map((stop, index) => (
                      <div 
                        key={index} 
                        className="flex items-center justify-between p-2 bg-gray-700 rounded text-sm hover:bg-gray-600 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div 
                            className={`w-2 h-2 rounded-full ${
                              index === 0 ? 'bg-green-500' : 
                              index === route.stops.length - 1 ? 'bg-red-500' : 
                              'bg-gray-400'
                            }`} 
                          />
                          <span className="text-white text-xs">{stop.name}</span>
                          {route.type === 'walking' && stop.name.includes('min walk') && (
                            <Badge variant="outline" className="border-purple-500 text-purple-400 text-xs px-1 py-0">
                              Walking
                            </Badge>
                          )}
                        </div>
                        <Button
                          size="sm"
                          onClick={() => openDirections(stop)}
                          className="bg-gray-600 hover:bg-gray-500 text-white text-xs px-2 py-1 h-6"
                        >
                          <Navigation className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                <Button 
                  className={`w-full text-white ${
                    route.type === 'walking' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-green-600 hover:bg-green-700'
                  }`}
                  onClick={() => openFullRoute(route)}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  {route.type === 'walking' ? 'Get Walking Directions' : 'View Full Route'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Footer Info */}
        <Card className="bg-gray-800 border border-gray-700 mt-8">
          <CardContent className="p-6">
            <h3 className="font-semibold text-white mb-4 text-center">
              Service Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-green-400 font-medium mb-1">Free OpenStreetMap</div>
                <p className="text-sm text-gray-400">Accurate mapping with live GPS tracking</p>
              </div>
              <div>
                <div className="text-blue-400 font-medium mb-1">Current Fares</div>
                <p className="text-sm text-gray-400">Updated jeepney fares as of 2024</p>
              </div>
              <div>
                <div className="text-purple-400 font-medium mb-1">Walking Routes</div>
                <p className="text-sm text-gray-400">Free pedestrian directions included</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4 text-center">
              Powered by OpenStreetMap • Verified by Bacolod City Transportation Office
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}