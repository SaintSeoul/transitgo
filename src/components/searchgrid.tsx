import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  MessageCircle, 
  ShoppingBag, 
  Newspaper, 
  TrendingUp, 
  Home, 
  Map, 
  Film, 
  Music, 
  Calendar,
  Book,
  Camera
} from 'lucide-react';

export default function ServicesGrid() {
  const services = [
    { name: 'Mail', icon: Mail, color: 'text-blue-500', href: '#mail' },
    { name: 'Community', icon: MessageCircle, color: 'text-green-500', href: '#community' },
    { name: 'Shopping', icon: ShoppingBag, color: 'text-purple-500', href: '#shopping' },
    { name: 'News', icon: Newspaper, color: 'text-red-500', href: '#news' },
    { name: 'Finance', icon: TrendingUp, color: 'text-orange-500', href: '#finance' },
    { name: 'Real Estate', icon: Home, color: 'text-indigo-500', href: '#realestate' },
    { name: 'Maps', icon: Map, color: 'text-teal-500', href: '/maps' },
    { name: 'Movies', icon: Film, color: 'text-pink-500', href: '#movie' },
    { name: 'Music', icon: Music, color: 'text-yellow-500', href: '#music' },
    { name: 'Calendar', icon: Calendar, color: 'text-cyan-500', href: '#calendar' },
    { name: 'Blog', icon: Book, color: 'text-emerald-500', href: '#blog' },
    { name: 'Photos', icon: Camera, color: 'text-violet-500', href: '#photo' }
  ];

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Where2Go Services</h2>
        <a href="#all-services" className="text-green-600 hover:text-green-700 text-sm">
          View All →
        </a>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {services.map((service, index) => {
          const IconComponent = service.icon;
          const isInternalLink = service.href.startsWith('/');
          
          const cardContent = (
            <CardContent className="flex flex-col items-center justify-center p-6 text-center">
              <div className={`${service.color} mb-3 group-hover:scale-110 transition-transform`}>
                <IconComponent className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                {service.name}
              </span>
            </CardContent>
          );

          return (
            <Card 
              key={index} 
              className="hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer group"
            >
              {isInternalLink ? (
                <Link to={service.href}>
                  {cardContent}
                </Link>
              ) : (
                <a href={service.href}>
                  {cardContent}
                </a>
              )}
            </Card>
          );
        })}
      </div>
    </section>
  );
}