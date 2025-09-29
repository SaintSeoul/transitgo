import { Clock, MapPin, Star, Navigation } from 'lucide-react';

interface RouteCardProps {
  route: {
    id: string;
    from: string;
    to: string;
    duration: string;
    fare: string;
    transfers: number;
    rating: number;
    popularity: 'high' | 'medium' | 'low';
    steps: Array<{
      mode: 'walk' | 'jeepney' | 'bus' | 'tricycle';
      from: string;
      to: string;
      duration: string;
      instructions: string;
      fare?: string;
      vehicle?: string;
    }>;
  };
  onSelect: () => void;
}

export default function RouteCard({ route, onSelect }: RouteCardProps) {
  const getModeIcon = (mode: string) => {
    switch (mode) {
      case 'jeepney': return '🚌';
      case 'bus': return '🚍';
      case 'tricycle': return '🛺';
      case 'walk': return '🚶';
      default: return '🚐';
    }
  };

  const getPopularityColor = (popularity: string) => {
    switch (popularity) {
      case 'high': return 'bg-green-600';
      case 'medium': return 'bg-yellow-600';
      case 'low': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-lg font-semibold text-white">
              {route.from} → {route.to}
            </h3>
            <div className={`w-2 h-2 rounded-full ${getPopularityColor(route.popularity)}`}></div>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{route.duration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-green-400 font-medium">{route.fare}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>{route.transfers} transfer{route.transfers !== 1 ? 's' : ''}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400" />
              <span>{route.rating}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Route Steps */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {route.steps.map((step, index) => (
            <div key={index} className="flex items-center space-x-2 flex-shrink-0">
              <div className="flex items-center space-x-1 bg-gray-700 px-2 py-1 rounded-md">
                <span className="text-lg">{getModeIcon(step.mode)}</span>
                <span className="text-xs text-gray-300">{step.duration}</span>
              </div>
              {index < route.steps.length - 1 && (
                <div className="w-2 h-0.5 bg-gray-600"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={onSelect}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md flex items-center justify-center space-x-2 transition-colors"
      >
        <Navigation className="w-4 h-4" />
        <span>Select Route</span>
      </button>
    </div>
  );
}