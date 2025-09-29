import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, MapPin } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="text-center space-y-8 max-w-md px-6">
        <div className="space-y-4">
          <div className="text-8xl font-bold text-gray-600">404</div>
          <h1 className="text-3xl font-bold">Page Not Found</h1>
          <p className="text-gray-400 text-lg">
            Oops! The route you're looking for doesn't exist. Let's get you back on track.
          </p>
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md flex items-center justify-center space-x-2 transition-colors"
          >
            <Home className="w-5 h-5" />
            <span>Go Home</span>
          </button>
          
          <button 
            onClick={() => navigate(-1)}
            className="w-full border border-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-md flex items-center justify-center space-x-2 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Go Back</span>
          </button>
        </div>

        <div className="pt-8 border-t border-gray-700">
          <div className="flex items-center justify-center space-x-2 text-gray-500">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">TransitGo - Bacolod City Navigation</span>
          </div>
        </div>
      </div>
    </div>
  );
}