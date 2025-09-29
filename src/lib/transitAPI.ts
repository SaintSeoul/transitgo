// Transit API utilities for Bacolod City public transportation

export interface Location {
  lat: number;
  lng: number;
  name?: string;
}

export interface RouteStep {
  mode: 'walk' | 'jeepney' | 'bus' | 'tricycle';
  vehicle?: string;
  from: string;
  to: string;
  duration: string;
  distance?: string;
  fare?: number;
  instructions: string;
  coordinates?: Location[];
}

export interface TransitRoute {
  id: string;
  name: string;
  duration: string;
  transfers: number;
  fare: number;
  vehicles: string[];
  steps: RouteStep[];
  type: 'fastest' | 'cheapest' | 'least-transfers';
  crowdLevel: 'low' | 'medium' | 'high';
}

// Bacolod City jeepney routes data
export const BACOLOD_ROUTES = {
  'bata-mandalagan': {
    name: 'Bata-Mandalagan',
    color: '#ef4444',
    fare: 12,
    stops: [
      { name: 'Bata Terminal', lat: 10.6750, lng: 122.9520 },
      { name: 'Public Plaza', lat: 10.6770, lng: 122.9540 },
      { name: 'Lacson Street', lat: 10.6850, lng: 122.9600 },
      { name: 'SM City Bacolod', lat: 10.6920, lng: 122.9650 },
      { name: 'Gaisano City', lat: 10.6980, lng: 122.9680 },
      { name: 'Mandalagan Terminal', lat: 10.7000, lng: 122.9700 }
    ],
    schedule: {
      firstTrip: '05:00',
      lastTrip: '21:00',
      frequency: '5-8 minutes'
    }
  },
  'libertad-mandalagan': {
    name: 'Libertad-Mandalagan',
    color: '#22c55e',
    fare: 10,
    stops: [
      { name: 'Libertad Terminal', lat: 10.6700, lng: 122.9500 },
      { name: 'Public Plaza', lat: 10.6770, lng: 122.9540 },
      { name: 'Lacson Street', lat: 10.6850, lng: 122.9600 },
      { name: 'Robinson\'s Place', lat: 10.6900, lng: 122.9620 },
      { name: 'Mandalagan Terminal', lat: 10.7000, lng: 122.9700 }
    ],
    schedule: {
      firstTrip: '05:30',
      lastTrip: '20:30',
      frequency: '6-10 minutes'
    }
  },
  'handumanan': {
    name: 'Handumanan',
    color: '#3b82f6',
    fare: 12,
    stops: [
      { name: 'Handumanan Terminal', lat: 10.6600, lng: 122.9400 },
      { name: 'Alijis Road', lat: 10.6700, lng: 122.9480 },
      { name: 'Public Plaza', lat: 10.6770, lng: 122.9540 },
      { name: 'Lacson Street', lat: 10.6850, lng: 122.9600 },
      { name: 'SM City Bacolod', lat: 10.6920, lng: 122.9650 }
    ],
    schedule: {
      firstTrip: '05:15',
      lastTrip: '20:45',
      frequency: '7-12 minutes'
    }
  }
};

// Get current location using browser's geolocation API
export const getCurrentLocation = (): Promise<Location> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      },
      (error) => {
        // Fallback to Bacolod City center
        resolve({ lat: 10.6770, lng: 122.9540, name: 'Bacolod City Center' });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  });
};

// Calculate distance between two points using Haversine formula
export const calculateDistance = (point1: Location, point2: Location): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (point2.lat - point1.lat) * Math.PI / 180;
  const dLng = (point2.lng - point1.lng) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(point1.lat * Math.PI / 180) * Math.cos(point2.lat * Math.PI / 180) * 
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

// Find nearest jeepney stop to a location
export const findNearestStop = (location: Location, routeId?: string) => {
  let allStops: { name: string; lat: number; lng: number }[] = [];
  
  if (routeId && BACOLOD_ROUTES[routeId as keyof typeof BACOLOD_ROUTES]) {
    allStops = BACOLOD_ROUTES[routeId as keyof typeof BACOLOD_ROUTES].stops;
  } else {
    // Get all stops from all routes
    Object.values(BACOLOD_ROUTES).forEach(route => {
      allStops = [...allStops, ...route.stops];
    });
  }

  let nearestStop = allStops[0];
  let minDistance = calculateDistance(location, allStops[0]);

  allStops.forEach(stop => {
    const distance = calculateDistance(location, stop);
    if (distance < minDistance) {
      minDistance = distance;
      nearestStop = stop;
    }
  });

  return { stop: nearestStop, distance: minDistance };
};

// Generate route options between two locations
export const generateRouteOptions = (from: string, to: string, currentLocation?: Location): TransitRoute[] => {
  // This is a simplified route generation
  // In a real app, this would use proper routing algorithms and real-time data
  
  const routes: TransitRoute[] = [
    {
      id: '1',
      name: 'Fastest Route',
      duration: '25 mins',
      transfers: 1,
      fare: 24,
      vehicles: ['Bata-Mandalagan Jeepney', 'Walking'],
      type: 'fastest',
      crowdLevel: 'medium',
      steps: [
        {
          mode: 'walk',
          from: from,
          to: 'Bata Terminal',
          duration: '5 mins',
          distance: '400m',
          instructions: 'Walk southeast to Bata Terminal'
        },
        {
          mode: 'jeepney',
          vehicle: 'Bata-Mandalagan Route',
          from: 'Bata Terminal',
          to: 'SM City Bacolod',
          duration: '15 mins',
          fare: 12,
          instructions: 'Take Bata-Mandalagan jeepney towards Mandalagan'
        },
        {
          mode: 'walk',
          from: 'SM City Bacolod',
          to: to,
          duration: '5 mins',
          distance: '200m',
          instructions: 'Walk to your destination'
        }
      ]
    },
    {
      id: '2',
      name: 'Cheapest Route',
      duration: '35 mins',
      transfers: 2,
      fare: 18,
      vehicles: ['Libertad-Mandalagan Jeepney', 'Tricycle'],
      type: 'cheapest',
      crowdLevel: 'low',
      steps: [
        {
          mode: 'walk',
          from: from,
          to: 'Libertad Terminal',
          duration: '8 mins',
          distance: '600m',
          instructions: 'Walk to Libertad Terminal'
        },
        {
          mode: 'jeepney',
          vehicle: 'Libertad-Mandalagan Route',
          from: 'Libertad Terminal',
          to: 'Public Plaza',
          duration: '12 mins',
          fare: 10,
          instructions: 'Take Libertad-Mandalagan jeepney to Public Plaza'
        },
        {
          mode: 'tricycle',
          vehicle: 'Tricycle',
          from: 'Public Plaza',
          to: to,
          duration: '15 mins',
          fare: 8,
          instructions: 'Take tricycle to destination'
        }
      ]
    }
  ];

  return routes;
};

// Get real-time vehicle information (simulated)
export const getVehicleInfo = (routeId: string) => {
  return {
    vehicles: [
      {
        id: `${routeId.toUpperCase()}-001`,
        location: 'Lacson Street',
        nextStop: 'SM City Bacolod',
        eta: '3 mins',
        capacity: 'medium' as const,
        status: 'on-time' as const
      }
    ],
    lastUpdated: new Date().toISOString()
  };
};

// Convert address to coordinates (geocoding simulation)
export const geocodeAddress = async (address: string): Promise<Location> => {
  // In a real app, this would use a geocoding service
  // For now, return some common Bacolod locations
  const commonLocations: { [key: string]: Location } = {
    'sm city bacolod': { lat: 10.6920, lng: 122.9650, name: 'SM City Bacolod' },
    'public plaza': { lat: 10.6770, lng: 122.9540, name: 'Bacolod Public Plaza' },
    'robinson\'s place': { lat: 10.6900, lng: 122.9620, name: 'Robinson\'s Place Bacolod' },
    'university of st. la salle': { lat: 10.6850, lng: 122.9580, name: 'University of St. La Salle' },
    'bacolod airport': { lat: 10.6459, lng: 122.9312, name: 'Bacolod-Silay Airport' }
  };

  const key = address.toLowerCase();
  return commonLocations[key] || { lat: 10.6770, lng: 122.9540, name: address };
};

// Format duration in minutes to human readable format
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes} min${minutes !== 1 ? 's' : ''}`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}h ${remainingMinutes}m`;
};

// Format fare in Philippine Peso
export const formatFare = (amount: number): string => {
  return `₱${amount}`;
};