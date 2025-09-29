import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function NewsSection() {
  const newsCategories = [
    {
      title: 'Politics',
      articles: [
        { title: 'Senate Hearing on Key Issues', time: '2 hours ago' },
        { title: 'New Policy Announcement Expected', time: '3 hours ago' },
        { title: 'Congress Session Schedule Confirmed', time: '4 hours ago' }
      ]
    },
    {
      title: 'Economy',
      articles: [
        { title: 'PSE Index Continues to Rise', time: '1 hour ago' },
        { title: 'Peso Exchange Rate Update', time: '2 hours ago' },
        { title: 'Real Estate Market Trends', time: '3 hours ago' }
      ]
    },
    {
      title: 'Local News',
      articles: [
        { title: 'Weather: Sunny Nationwide', time: '30 minutes ago' },
        { title: 'Traffic Situation Update', time: '1 hour ago' },
        { title: 'COVID-19 Status Report', time: '2 hours ago' }
      ]
    },
    {
      title: 'Sports',
      articles: [
        { title: 'PBA League Game Results', time: '1 hour ago' },
        { title: 'Premier League Match Schedule', time: '2 hours ago' },
        { title: 'Olympics Preparation Update', time: '3 hours ago' }
      ]
    }
  ];

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">News</h2>
        <a href="#more-news" className="text-green-600 hover:text-green-700 text-sm">
          View More →
        </a>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {newsCategories.map((category, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                {category.title}
                <Badge variant="secondary" className="text-xs">
                  {category.articles.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {category.articles.map((article, articleIndex) => (
                <div key={articleIndex} className="border-b border-gray-100 last:border-0 pb-2 last:pb-0">
                  <h4 className="text-sm font-medium text-gray-800 hover:text-green-600 cursor-pointer line-clamp-2">
                    {article.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">{article.time}</p>
                </div>
              ))}
              <a 
                href={`#${category.title.toLowerCase()}`}
                className="text-xs text-green-600 hover:text-green-700 font-medium"
              >
                More {category.title} →
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}