import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, Clock, Phone, ArrowLeft, Search, Filter, Store, Coffee, Utensils, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Shops() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Shops', icon: Store },
    { id: 'restaurants', name: 'Restaurants', icon: Utensils },
    { id: 'cafes', name: 'Cafes', icon: Coffee },
    { id: 'shopping', name: 'Shopping', icon: ShoppingBag },
    { id: 'services', name: 'Services', icon: Store }
  ];

  const nearbyShops = [
    {
      id: 1,
      name: 'Chicken House',
      category: 'restaurants',
      rating: 4.6,
      distance: '0.3 km',
      address: 'Lacson Street, Bacolod City',
      phone: '(034) 433-1234',
      hours: '10:00 AM - 10:00 PM',
      image: '🍗',
      description: 'Famous for inasal chicken and local delicacies',
      price: '₱₱',
      isOpen: true
    },
    {
      id: 2,
      name: 'Starbucks Robinson\'s',
      category: 'cafes',
      rating: 4.4,
      distance: '0.5 km',
      address: 'Robinson\'s Place Bacolod',
      phone: '(034) 434-5678',
      hours: '6:00 AM - 11:00 PM',
      image: '☕',
      description: 'Premium coffee and pastries',
      price: '₱₱₱',
      isOpen: true
    },
    {
      id: 3,
      name: 'Gaisano City Mall',
      category: 'shopping',
      rating: 4.3,
      distance: '0.7 km',
      address: 'Lacson Street, Bacolod City',
      phone: '(034) 433-9876',
      hours: '10:00 AM - 9:00 PM',
      image: '🏬',
      description: 'Department store with local and international brands',
      price: '₱₱',
      isOpen: true
    },
    {
      id: 4,
      name: 'Calea Pastries & Coffee',
      category: 'cafes',
      rating: 4.7,
      distance: '0.8 km',
      address: 'Lacson Street, Bacolod City',
      phone: '(034) 435-1111',
      hours: '7:00 AM - 10:00 PM',
      image: '🧁',
      description: 'Best cakes and pastries in Bacolod',
      price: '₱₱',
      isOpen: true
    },
    {
      id: 5,
      name: 'Manokan Country',
      category: 'restaurants',
      rating: 4.5,
      distance: '1.2 km',
      address: 'Araneta Street, Bacolod City',
      phone: '(034) 434-2222',
      hours: '5:00 PM - 2:00 AM',
      image: '🍖',
      description: 'Street food paradise with various inasal stalls',
      price: '₱',
      isOpen: false
    },
    {
      id: 6,
      name: 'SM City Bacolod',
      category: 'shopping',
      rating: 4.4,
      distance: '1.5 km',
      address: 'North Drive, Bacolod City',
      phone: '(034) 441-8888',
      hours: '10:00 AM - 10:00 PM',
      image: '🛍️',
      description: 'Largest shopping mall in Bacolod',
      price: '₱₱₱',
      isOpen: true
    },
    {
      id: 7,
      name: 'Bob\'s Restaurant',
      category: 'restaurants',
      rating: 4.2,
      distance: '1.8 km',
      address: 'Goldenfield Commercial Complex',
      phone: '(034) 433-3333',
      hours: '11:00 AM - 11:00 PM',
      image: '🍽️',
      description: 'Family restaurant serving Filipino and international cuisine',
      price: '₱₱',
      isOpen: true
    },
    {
      id: 8,
      name: 'Quantum Cafe',
      category: 'cafes',
      rating: 4.3,
      distance: '2.1 km',
      address: 'Mandalagan, Bacolod City',
      phone: '(034) 476-4444',
      hours: '6:00 AM - 12:00 AM',
      image: '🌟',
      description: 'Modern cafe with great ambiance and wifi',
      price: '₱₱',
      isOpen: true
    }
  ];

  const filteredShops = nearbyShops.filter(shop => {
    const matchesSearch = shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         shop.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || shop.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="inline-flex items-center text-green-400 hover:text-green-500">
              <ArrowLeft className="w-5 h-5 mr-2" />
              <span className="text-2xl font-bold">Where2Go</span>
            </Link>
            <h1 className="text-xl font-semibold">Shops Near Me</h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search and Filter Section */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search shops, restaurants, cafes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-green-400"
              />
            </div>
            <Button className="bg-green-600 hover:bg-green-700">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id 
                  ? "bg-green-600 hover:bg-green-700" 
                  : "border-gray-600 text-gray-300 hover:bg-gray-800"
                }
              >
                <category.icon className="w-4 h-4 mr-2" />
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">
            {filteredShops.length} shops found near you
          </h2>
          <p className="text-gray-400">
            Showing results within 5km of your location
          </p>
        </div>

        {/* Shops Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredShops.map((shop) => (
            <Card key={shop.id} className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-all duration-300 hover:scale-105">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{shop.image}</div>
                    <div>
                      <CardTitle className="text-lg text-white">{shop.name}</CardTitle>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 mr-1" />
                          <span className="text-sm text-gray-300">{shop.rating}</span>
                        </div>
                        <span className="text-gray-500">•</span>
                        <span className="text-sm text-gray-400">{shop.price}</span>
                      </div>
                    </div>
                  </div>
                  <Badge 
                    variant={shop.isOpen ? "default" : "secondary"}
                    className={shop.isOpen ? "bg-green-600" : "bg-red-600"}
                  >
                    {shop.isOpen ? "Open" : "Closed"}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-sm text-gray-400 mb-3">{shop.description}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-300">
                    <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{shop.distance} • {shop.address}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-300">
                    <Clock className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{shop.hours}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-300">
                    <Phone className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{shop.phone}</span>
                  </div>
                </div>
                
                <div className="flex space-x-2 mt-4">
                  <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                    View Details
                  </Button>
                  <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                    Directions
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredShops.length === 0 && (
          <div className="text-center py-12">
            <Store className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No shops found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}