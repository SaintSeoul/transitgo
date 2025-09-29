import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = [
    'Weather',
    'News',
    'COVID-19',
    'Stocks',
    'Exchange Rate',
    'Restaurants',
    'Movies',
    'Shopping'
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      alert(`Search: ${searchQuery}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="flex items-center border-2 border-green-500 rounded-lg overflow-hidden bg-white">
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onKeyPress={handleKeyPress}
          placeholder="Enter your search query"
          className="flex-1 border-0 focus:ring-0 text-lg px-4 py-3"
        />
        <Button 
          onClick={handleSearch}
          className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-none"
        >
          <Search className="w-5 h-5" />
        </Button>
      </div>
      
      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-b-lg shadow-lg z-10">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-left"
              onClick={() => {
                setSearchQuery(suggestion);
                setShowSuggestions(false);
              }}
            >
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}