import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import RoutesPage from './pages/Routes';
import Navigation from './pages/Navigation';
import NotFound from './pages/NotFound';
import FeedbackModal from './components/FeedbackModal';
import { Button } from './components/ui/button';
import { MessageSquare } from 'lucide-react';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/routes" element={<RoutesPage />} />
        <Route path="/navigation" element={<Navigation />} />
        <Route path="/feedback" element={
          <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <FeedbackModal>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <MessageSquare className="w-4 h-4 mr-2" />
                Open Feedback
              </Button>
            </FeedbackModal>
          </div>
        } />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;