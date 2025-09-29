import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Navigation as NavigationIcon, MapPin, Clock, AlertTriangle, Phone, Volume2, VolumeX } from 'lucide-react';
import VehicleTracker from '../components/vehicletracker';
import MapComponent from '../components/mapcomponent';

interface NavigationStep {
  instruction: string;
  distance: string;
  duration: string;
  type: 'turn' | 'continue' | 'board' | 'alight' | 'walk';
  icon: string;
}

export default function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [estimatedArrival, setEstimatedArrival] = useState('');
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [showVehicleTracker, setShowVehicleTracker] = useState(false);

  const { route, from, to } = location.state || {};

  const navigationSteps: NavigationStep[] = [
    {
      instruction: "Head southeast on your current street toward Bata Terminal",
      distance: "200m",
      duration: "3 min",
      type: "walk",
      icon: "🚶"
    },
    {
      instruction: "Board Bata-Mandalagan jeepney at Bata Terminal",
      distance: "0m",
      duration: "2 min",
      type: "board",
      icon: "🚌"
    },
    {
      instruction: "Stay on jeepney for 12 stops",
      distance: "8.5km",
      duration: "15 min",
      type: "continue",
      icon: "🚌"
    },
    {
      instruction: "Alight at SM City Bacolod stop",
      distance: "0m",
      duration: "1 min",
      type: "alight",
      icon: "🚶"
    },
    {
      instruction: "Walk to your destination",
      distance: "150m",
      duration: "2 min",
      type: "walk",
      icon: "🚶"
    }
  ];

  useEffect(() => {
    // Calculate estimated arrival time
    const now = new Date();
    const totalMinutes = 23; // Total journey time
    const arrivalTime = new Date(now.getTime() + totalMinutes * 60000);
    setEstimatedArrival(arrivalTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  }, []);

  const handleStartNavigation = () => {
    setIsNavigating(true);
    // Simulate navigation progress
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < navigationSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, 8000); // Move to next step every 8 seconds for demo
  };

  const handleEmergencyCall = () => {
    // In a real app, this would initiate an emergency call
    alert('🚨 Emergency services contacted. Help is on the way.\n\nEmergency hotlines:\n• Police: 117\n• Fire: 116\n• Medical: 911');
  };

  const speakInstruction = (instruction: string) => {
    if (voiceEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(instruction);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    if (isNavigating && currentStep < navigationSteps.length) {
      speakInstruction(navigationSteps[currentStep].instruction);
    }
  }, [currentStep, isNavigating, voiceEnabled]);

  const handleLocationUpdate = (location: { lat: number; lng: number }) => {
    setCurrentLocation(location);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/routes')}
                className="flex items-center space-x-2 text-white hover:bg-gray-700 px-3 py-2 rounded-md transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Routes</span>
              </button>
              <div>
                <h1 className="text-lg font-semibold">Live Navigation</h1>
                <p className="text-sm text-gray-400">
                  To: <span className="text-white">{to || 'SM City Bacolod'}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowVehicleTracker(!showVehicleTracker)}
                className="text-white hover:bg-gray-700 p-2 rounded-md transition-colors"
                title="Toggle vehicle tracker"
              >
                <NavigationIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className="text-white hover:bg-gray-700 p-2 rounded-md transition-colors"
                title="Toggle voice guidance"
              >
                {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <button
                onClick={handleEmergencyCall}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md flex items-center space-x-1 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>SOS</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Map Section */}
        <div className="flex-1 relative">
          <MapComponent 
            from={from}
            to={to}
            route={route}
            showCurrentLocation={true}
            onLocationUpdate={handleLocationUpdate}
          />
          
          {/* Floating Navigation Card */}
          {isNavigating && (
            <div className="absolute top-4 left-4 right-4 z-20">
              <div className="bg-gray-800/95 backdrop-blur border border-gray-700 text-white rounded-lg shadow-xl">
                <div className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{navigationSteps[currentStep]?.icon}</div>
                    <div className="flex-1">
                      <p className="text-lg font-medium mb-1">
                        {navigationSteps[currentStep]?.instruction}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{navigationSteps[currentStep]?.distance}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{navigationSteps[currentStep]?.duration}</span>
                        </span>
                      </div>
                      <div className="mt-2 bg-gray-700 rounded-full h-1">
                        <div 
                          className="bg-blue-500 h-1 rounded-full transition-all duration-300"
                          style={{ width: `${((currentStep + 1) / navigationSteps.length) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ETA Card */}
          <div className="absolute top-4 right-4 z-20">
            <div className="bg-blue-600/95 backdrop-blur border border-blue-500 text-white rounded-lg shadow-xl">
              <div className="p-3">
                <div className="text-center">
                  <p className="text-sm opacity-90">ETA</p>
                  <p className="text-xl font-bold">{estimatedArrival}</p>
                  <p className="text-xs opacity-75">
                    {isNavigating ? `${navigationSteps.length - currentStep - 1} steps left` : '23 min remaining'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Live Alerts */}
          <div className="absolute bottom-20 left-4 right-4 z-20">
            <div className="bg-yellow-600/95 backdrop-blur border border-yellow-500 text-white rounded-lg shadow-xl">
              <div className="p-3">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4" />
                  <p className="text-sm">
                    <strong>Live Update:</strong> {isNavigating ? 'Navigation active' : 'Ready to start navigation'}
                    {currentLocation && ' • GPS signal strong'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vehicle Tracker Sidebar */}
        {showVehicleTracker && (
          <div className="w-80 bg-gray-800 border-l border-gray-700 p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Live Vehicles</h3>
              <button
                onClick={() => setShowVehicleTracker(false)}
                className="text-gray-400 hover:text-white"
              >
                ×
              </button>
            </div>
            <VehicleTracker route={route} />
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="bg-gray-800 border-t border-gray-700 p-4">
        <div className="max-w-7xl mx-auto">
          {!isNavigating ? (
            <div className="text-center space-y-4">
              <div className="grid grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-blue-400">23</p>
                  <p className="text-xs text-gray-400">MINUTES</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-400">₱24</p>
                  <p className="text-xs text-gray-400">TOTAL FARE</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-yellow-400">1</p>
                  <p className="text-xs text-gray-400">TRANSFER</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-400">
                    {currentLocation ? '📍' : '❌'}
                  </p>
                  <p className="text-xs text-gray-400">GPS</p>
                </div>
              </div>
              <button 
                onClick={handleStartNavigation}
                className="w-full bg-blue-600 hover:bg-blue-700 py-3 text-lg rounded-md flex items-center justify-center space-x-2 transition-colors"
              >
                <NavigationIcon className="w-5 h-5" />
                <span>Start Live Navigation</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">
                  Step {currentStep + 1} of {navigationSteps.length}
                </div>
                <span className="text-sm text-gray-400">
                  {navigationSteps[currentStep + 1] ? 
                    `Next: ${navigationSteps[currentStep + 1].instruction.substring(0, 30)}...` :
                    'Arriving at destination'
                  }
                </span>
              </div>
              <button 
                onClick={() => setIsNavigating(false)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                Stop Navigation
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}