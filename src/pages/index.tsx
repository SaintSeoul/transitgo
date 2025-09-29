import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { MapPin, Navigation, Clock, Star, MessageSquare, Search, Zap } from 'lucide-react';
import FeedbackModal from '../components/feedbackmodal';

export default function Index() {
  const navigate = useNavigate();
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');

  const popularDestinations = [
    { name: 'SM City Bacolod', distance: '2.5 km', time: '15 min', routes: 3 },
    { name: 'Capitol Park and Lagoon', distance: '1.8 km', time: '12 min', routes: 2 },
    { name: 'Robinsons Place Bacolod', distance: '3.2 km', time: '20 min', routes: 4 },
    { name: 'Bacolod Public Plaza', distance: '1.2 km', time: '8 min', routes: 2 },
    { name: 'University of St. La Salle', distance: '4.1 km', time: '25 min', routes: 3 },
    { name: 'Bacolod-Silay Airport', distance: '15.3 km', time: '45 min', routes: 2 }
  ];

  const liveUpdates = [
    { route: 'Jeepney Route 01', status: 'On Time', delay: 0, color: 'green' },
    { route: 'Jeepney Route 02', status: '5 min delay', delay: 5, color: 'yellow' },
    { route: 'Jeepney Route 03', status: 'On Time', delay: 0, color: 'green' },
    { route: 'Bus Route A', status: '3 min delay', delay: 3, color: 'yellow' },
    { route: 'Bus Route B', status: 'On Time', delay: 0, color: 'green' }
  ];

  const handleSearch = () => {
    if (searchFrom && searchTo) {
      navigate('/routes', { state: { from: searchFrom, to: searchTo } });
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Navigation className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">TransitGo</h1>
                <p className="text-sm text-gray-400">Bacolod City Navigation</p>
              </div>
            </div>
            <FeedbackModal>
              <button className="border border-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md flex items-center space-x-2 transition-colors">
                <MessageSquare className="w-4 h-4" />
                <span>Feedback</span>
              </button>
            </FeedbackModal>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8 border border-gray-700">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <Search className="w-6 h-6 mr-3 text-blue-400" />
            Plan Your Journey
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">From</label>
              <Input
                value={searchFrom}
                onChange={(e) => setSearchFrom(e.target.value)}
                placeholder="Enter starting location"
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">To</label>
              <Input
                value={searchTo}
                onChange={(e) => setSearchTo(e.target.value)}
                placeholder="Enter destination"
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
          </div>

          <button 
            onClick={handleSearch}
            disabled={!searchFrom || !searchTo}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-medium py-3 px-4 rounded-md flex items-center justify-center space-x-2 transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Find Routes</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Popular Destinations */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <Star className="w-5 h-5 mr-2 text-yellow-400" />
              Popular Destinations
            </h3>
            <div className="space-y-3">
              {popularDestinations.map((dest, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer"
                  onClick={() => {
                    setSearchTo(dest.name);
                    if (searchFrom) handleSearch();
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-blue-400" />
                    <div>
                      <p className="font-medium">{dest.name}</p>
                      <p className="text-sm text-gray-400">{dest.distance} • {dest.time}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-gray-600 text-gray-200">
                    {dest.routes} routes
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Live Traffic Updates */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <Zap className="w-5 h-5 mr-2 text-green-400" />
              Live Traffic Updates
            </h3>
            <div className="space-y-3">
              {liveUpdates.map((update, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      update.color === 'green' ? 'bg-green-400' : 
                      update.color === 'yellow' ? 'bg-yellow-400' : 'bg-red-400'
                    }`} />
                    <div>
                      <p className="font-medium">{update.route}</p>
                      <p className="text-sm text-gray-400">{update.status}</p>
                    </div>
                  </div>
                  <Clock className="w-4 h-4 text-gray-400" />
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-blue-900/30 rounded-lg border border-blue-800">
              <p className="text-sm text-blue-200">
                <Zap className="w-4 h-4 inline mr-1" />
                Real-time updates powered by GPS tracking
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <button 
            onClick={() => navigate('/routes')}
            className="h-16 border border-gray-600 hover:bg-gray-700 text-white rounded-md flex flex-col items-center justify-center space-y-1 transition-colors"
          >
            <MapPin className="w-6 h-6 text-blue-400" />
            <span className="text-sm">View All Routes</span>
          </button>
          
          <button 
            onClick={() => navigate('/navigation')}
            className="h-16 border border-gray-600 hover:bg-gray-700 text-white rounded-md flex flex-col items-center justify-center space-y-1 transition-colors"
          >
            <Navigation className="w-6 h-6 text-green-400" />
            <span className="text-sm">Start Navigation</span>
          </button>
          
          <FeedbackModal>
            <button className="h-16 w-full border border-gray-600 hover:bg-gray-700 text-white rounded-md flex flex-col items-center justify-center space-y-1 transition-colors">
              <MessageSquare className="w-6 h-6 text-purple-400" />
              <span className="text-sm">Report Issue</span>
            </button>
          </FeedbackModal>
        </div>
      </div>
    </div>
  );
}