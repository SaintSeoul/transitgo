import { useState, useEffect } from 'react';
import { MapPin, Clock, Users, Zap } from 'lucide-react';

interface VehicleTrackerProps {
  route?: any;
}

interface Vehicle {
  id: string;
  type: 'jeepney' | 'bus' | 'tricycle';
  route: string;
  location: string;
  eta: string;
  capacity: number;
  occupancy: number;
  status: 'on-time' | 'delayed' | 'arriving';
}

export default function VehicleTracker({ route }: VehicleTrackerProps) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate real-time vehicle tracking
    const mockVehicles: Vehicle[] = [
      {
        id: 'J001',
        type: 'jeepney',
        route: 'Bata-Mandalagan',
        location: 'Approaching Bata Terminal',
        eta: '2 min',
        capacity: 16,
        occupancy: 12,
        status: 'on-time'
      },
      {
        id: 'J002',
        type: 'jeepney',
        route: 'Bata-Mandalagan',
        location: 'Lacson Street',
        eta: '8 min',
        capacity: 16,
        occupancy: 8,
        status: 'on-time'
      },
      {
        id: 'B001',
        type: 'bus',
        route: 'City Bus Route A',
        location: 'Capitol Park',
        eta: '5 min',
        capacity: 40,
        occupancy: 25,
        status: 'delayed'
      }
    ];

    setVehicles(mockVehicles);
    setLoading(false);

    // Simulate real-time updates
    const interval = setInterval(() => {
      setVehicles(prev => prev.map(vehicle => ({
        ...vehicle,
        eta: `${Math.max(1, parseInt(vehicle.eta) - 1)} min`,
        occupancy: Math.max(0, Math.min(vehicle.capacity, vehicle.occupancy + Math.floor(Math.random() * 3) - 1))
      })));
    }, 10000);

    return () => clearInterval(interval);
  }, [route]);

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case 'jeepney': return '🚌';
      case 'bus': return '🚍';
      case 'tricycle': return '🛺';
      default: return '🚐';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-time': return 'text-green-400';
      case 'delayed': return 'text-yellow-400';
      case 'arriving': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };

  const getOccupancyColor = (occupancy: number, capacity: number) => {
    const percentage = (occupancy / capacity) * 100;
    if (percentage < 50) return 'text-green-400';
    if (percentage < 80) return 'text-yellow-400';
    return 'text-red-400';
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-gray-700 rounded-lg p-3 animate-pulse">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-600 rounded"></div>
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-600 rounded w-3/4"></div>
                <div className="h-2 bg-gray-600 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {vehicles.map((vehicle) => (
        <div key={vehicle.id} className="bg-gray-700 rounded-lg p-3 hover:bg-gray-600 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">{getVehicleIcon(vehicle.type)}</div>
              <div>
                <p className="font-medium text-sm">{vehicle.route}</p>
                <p className="text-xs text-gray-400">{vehicle.id}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-sm font-medium ${getStatusColor(vehicle.status)}`}>
                {vehicle.eta}
              </p>
              <p className="text-xs text-gray-400 capitalize">{vehicle.status}</p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center space-x-1">
              <MapPin className="w-3 h-3" />
              <span>{vehicle.location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-3 h-3" />
              <span className={getOccupancyColor(vehicle.occupancy, vehicle.capacity)}>
                {vehicle.occupancy}/{vehicle.capacity}
              </span>
            </div>
          </div>

          {/* Occupancy bar */}
          <div className="mt-2">
            <div className="w-full bg-gray-600 rounded-full h-1">
              <div 
                className={`h-1 rounded-full transition-all duration-300 ${
                  (vehicle.occupancy / vehicle.capacity) < 0.5 ? 'bg-green-400' :
                  (vehicle.occupancy / vehicle.capacity) < 0.8 ? 'bg-yellow-400' : 'bg-red-400'
                }`}
                style={{ width: `${(vehicle.occupancy / vehicle.capacity) * 100}%` }}
              />
            </div>
          </div>
        </div>
      ))}

      <div className="mt-4 p-3 bg-blue-900/30 rounded-lg border border-blue-800">
        <div className="flex items-center space-x-2 text-blue-200">
          <Zap className="w-4 h-4" />
          <p className="text-xs">
            Live tracking updates every 10 seconds
          </p>
        </div>
      </div>
    </div>
  );
}