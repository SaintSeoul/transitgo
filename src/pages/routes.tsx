import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Navigation, Star, Zap } from 'lucide-react';
import RouteCard from '../components/routecard';

interface Route {
  id: string;
  from: string;
  to: string;
  duration: string;
  fare: string;
  transfers: number;
  steps: RouteStep[];
  rating: number;
  popularity: 'high' | 'medium' | 'low';
}

interface RouteStep {
  mode: 'walk' | 'jeepney' | 'bus' | 'tricycle';
  from: string;
  to: string;
  duration: string;
  instructions: string;
  fare?: string;
  vehicle?: string;
}

export default function Routes() {
  const location = useLocation();
  const navigate = useNavigate();
  const [routes, setRoutes] = useState<Route[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'fastest' | 'cheapest' | 'popular'>('fastest');

  const { from, to } = location.state || { from: 'Current Location', to: 'SM City Bacolod' };

  useEffect(() => {
    // Simulate API call to fetch routes
    const fetchRoutes = async () => {
      setLoading(true);
      
      // Mock route data
      const mockRoutes: Route[] = [
        {
          id: '1',
          from,
          to,
          duration: '23 min',
          fare: '₱24',
          transfers: 1,
          rating: 4.5,
          popularity: 'high',
          steps: [
            {
              mode: 'walk',
              from: from,
              to: 'Bata Terminal',
              duration: '3 min',
              instructions: 'Walk to Bata Terminal',
            },
            {
              mode: 'jeepney',
              from: 'Bata Terminal',
              to: 'SM City Bacolod',
              duration: '15 min',
              instructions: 'Take Bata-Mandalagan jeepney',
              fare: '₱12',
              vehicle: 'Jeepney Route 01'
            },
            {
              mode: 'walk',
              from: 'SM City Bacolod',
              to: to,
              duration: '5 min',
              instructions: 'Walk to destination',
            }
          ]
        },
        {
          id: '2',
          from,
          to,
          duration: '31 min',
          fare: '₱18',
          transfers: 0,
          rating: 4.2,
          popularity: 'medium',
          steps: [
            {
              mode: 'walk',
              from: from,
              to: 'Lacson Street',
              duration: '5 min',
              instructions: 'Walk to Lacson Street',
            },
            {
              mode: 'bus',
              from: 'Lacson Street',
              to: 'SM City Bacolod',
              duration: '20 min',
              instructions: 'Take City Bus Route A',
              fare: '₱15',
              vehicle: 'Bus Route A'
            },
            {
              mode: 'walk',
              from: 'SM City Bacolod',
              to: to,
              duration: '6 min',
              instructions: 'Walk to destination',
            }
          ]
        },
        {
          id: '3',
          from,
          to,
          duration: '28 min',
          fare: '₱30',
          transfers: 2,
          rating: 3.8,
          popularity: 'low',
          steps: [
            {
              mode: 'tricycle',
              from: from,
              to: 'Public Plaza',
              duration: '8 min',
              instructions: 'Take tricycle to Public Plaza',
              fare: '₱15',
              vehicle: 'Tricycle'
            },
            {
              mode: 'jeepney',
              from: 'Public Plaza',
              to: 'Capitol Park',
              duration: '12 min',
              instructions: 'Take Plaza-Capitol jeepney',
              fare: '₱10',
              vehicle: 'Jeepney Route 03'
            },
            {
              mode: 'walk',
              from: 'Capitol Park',
              to: to,
              duration: '8 min',
              instructions: 'Walk to destination',
            }
          ]
        }
      ];

      // Sort routes based on selected criteria
      const sortedRoutes = [...mockRoutes].sort((a, b) => {
        switch (sortBy) {
          case 'fastest':
            return parseInt(a.duration) - parseInt(b.duration);
          case 'cheapest':
            return parseInt(a.fare.replace('₱', '')) - parseInt(b.fare.replace('₱', ''));
          case 'popular':
            const popularityOrder = { high: 3, medium: 2, low: 1 };
            return popularityOrder[b.popularity] - popularityOrder[a.popularity];
          default:
            return 0;
        }
      });

      setRoutes(sortedRoutes);
      setLoading(false);
    };

    fetchRoutes();
  }, [from, to, sortBy]);

  const handleRouteSelect = (route: Route) => {
    navigate('/navigation', { state: { route, from, to } });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/')}
                className="flex items-center space-x-2 text-white hover:bg-gray-700 px-3 py-2 rounded-md transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <div>
                <h1 className="text-xl font-bold">Available Routes</h1>
                <p className="text-sm text-gray-400">
                  From <span className="text-white">{from}</span> to <span className="text-white">{to}</span>
                </p>
              </div>
            </div>
            <button 
              onClick={() => navigate('/navigation')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center space-x-2 transition-colors"
            >
              <Navigation className="w-4 h-4" />
              <span>Start Navigation</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Sort Options */}
        <div className="flex items-center space-x-4 mb-6">
          <span className="text-sm font-medium text-gray-300">Sort by:</span>
          <div className="flex space-x-2">
            {[
              { key: 'fastest', label: 'Fastest', icon: Zap },
              { key: 'cheapest', label: 'Cheapest', icon: Star },
              { key: 'popular', label: 'Popular', icon: Star }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setSortBy(key as any)}
                className={`px-3 py-2 rounded-md text-sm font-medium flex items-center space-x-1 transition-colors ${
                  sortBy === key
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Routes List */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-800 rounded-xl p-6 border border-gray-700 animate-pulse">
                <div className="flex items-center justify-between mb-4">
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-600 rounded w-32"></div>
                    <div className="h-3 bg-gray-600 rounded w-24"></div>
                  </div>
                  <div className="h-8 bg-gray-600 rounded w-20"></div>
                </div>
                <div className="h-3 bg-gray-600 rounded w-full mb-2"></div>
                <div className="h-3 bg-gray-600 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {routes.map((route) => (
              <RouteCard
                key={route.id}
                route={route}
                onSelect={() => handleRouteSelect(route)}
              />
            ))}
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <button 
            onClick={() => navigate('/')}
            className="h-16 border border-gray-600 hover:bg-gray-700 text-white rounded-md flex flex-col items-center justify-center space-y-1 transition-colors"
          >
            <MapPin className="w-6 h-6 text-blue-400" />
            <span className="text-sm">New Search</span>
          </button>
          
          <button 
            onClick={() => navigate('/navigation')}
            className="h-16 border border-gray-600 hover:bg-gray-700 text-white rounded-md flex flex-col items-center justify-center space-y-1 transition-colors"
          >
            <Navigation className="w-6 h-6 text-green-400" />
            <span className="text-sm">Quick Navigation</span>
          </button>
        </div>
      </div>
    </div>
  );
}