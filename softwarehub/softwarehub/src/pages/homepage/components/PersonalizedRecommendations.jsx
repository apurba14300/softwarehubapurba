import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PersonalizedRecommendations = () => {
  const [activeTab, setActiveTab] = useState('picked');

  const recommendationTabs = [
    { id: 'picked', label: 'Picked for You', icon: 'Heart' },
    { id: 'trending', label: 'Trending', icon: 'TrendingUp' },
    { id: 'new', label: 'New Releases', icon: 'Sparkles' },
    { id: 'popular', label: 'Most Popular', icon: 'Star' }
  ];

  const recommendations = {
    picked: [
      {
        id: 1,
        name: 'Notion',
        category: 'Productivity',
        rating: 4.7,
        downloads: '1.2M',
        image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop',
        description: 'All-in-one workspace for notes, tasks, and collaboration',
        reason: 'Based on your productivity software usage',
        price: 'Freemium',
        matchScore: 95
      },
      {
        id: 2,
        name: 'Figma',
        category: 'Design',
        rating: 4.8,
        downloads: '1.5M',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop',
        description: 'Collaborative interface design tool',
        reason: 'Popular among creative professionals',
        price: 'Freemium',
        matchScore: 92
      },
      {
        id: 3,
        name: 'Obsidian',
        category: 'Knowledge',
        rating: 4.6,
        downloads: '800K',
        image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=300&h=200&fit=crop',
        description: 'Powerful knowledge base on top of local folder of plain text files',
        reason: 'Perfect for note-taking enthusiasts',
        price: 'Free',
        matchScore: 88
      },
      {
        id: 4,
        name: 'Loom',
        category: 'Communication',
        rating: 4.5,
        downloads: '950K',
        image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop',
        description: 'Quick video messaging for work',
        reason: 'Great for remote collaboration',
        price: 'Freemium',
        matchScore: 85
      }
    ],
    trending: [
      {
        id: 5,
        name: 'ChatGPT Desktop',
        category: 'AI Tools',
        rating: 4.9,
        downloads: '3.2M',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=200&fit=crop',
        description: 'AI-powered conversational assistant',
        reason: 'Trending in AI category',
        price: 'Freemium',
        matchScore: 98
      },
      {
        id: 6,
        name: 'Midjourney',
        category: 'AI Art',
        rating: 4.7,
        downloads: '2.1M',
        image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=300&h=200&fit=crop',
        description: 'AI image generation tool',
        reason: 'Hot in creative AI space',
        price: 'Premium',
        matchScore: 94
      }
    ],
    new: [
      {
        id: 7,
        name: 'Arc Browser',
        category: 'Web Browser',
        rating: 4.4,
        downloads: '500K',
        image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=300&h=200&fit=crop',
        description: 'Reimagined web browser for productivity',
        reason: 'Just launched this month',
        price: 'Free',
        matchScore: 87
      }
    ],
    popular: [
      {
        id: 8,
        name: 'Visual Studio Code',
        category: 'Development',
        rating: 4.9,
        downloads: '5.1M',
        image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=300&h=200&fit=crop',
        description: 'Lightweight but powerful source code editor',
        reason: 'Most downloaded development tool',
        price: 'Free',
        matchScore: 96
      }
    ]
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)]?.map((_, i) => (
          <Icon
            key={i}
            name="Star"
            size={12}
            className={i < fullStars ? "text-yellow-400 fill-current" : 
                      (i === fullStars && hasHalfStar ? "text-yellow-400 fill-current" : "text-gray-300")}
          />
        ))}
        <span className="text-xs text-muted-foreground ml-1">({rating})</span>
      </div>
    );
  };

  const getMatchScoreColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 80) return 'text-blue-600 bg-blue-50 border-blue-200';
    return 'text-orange-600 bg-orange-50 border-orange-200';
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Recommended for You
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover software tailored to your interests and usage patterns. Our AI-powered recommendations help you find your next favorite tool.
          </p>
        </div>

        {/* Recommendation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {recommendationTabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground shadow-soft'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Recommendations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {(recommendations?.[activeTab] || [])?.map((software) => (
            <div key={software?.id} className="group bg-card rounded-xl shadow-soft hover:shadow-elevated transition-all duration-300 border border-border overflow-hidden">
              {/* Image Container */}
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={software?.image}
                  alt={software?.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Match Score Badge */}
                <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium border ${getMatchScoreColor(software?.matchScore)}`}>
                  {software?.matchScore}% match
                </div>
                
                {/* Price Badge */}
                <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${
                  software?.price === 'Free' ? 'bg-green-100 text-green-700 border border-green-200' :
                  software?.price === 'Premium'? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-orange-100 text-orange-700 border border-orange-200'
                }`}>
                  {software?.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="mb-3">
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {software?.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{software?.category}</p>
                </div>

                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {software?.description}
                </p>

                {/* Rating */}
                <div className="mb-3">
                  {renderStars(software?.rating)}
                </div>

                {/* Recommendation Reason */}
                <div className="mb-4 p-2 bg-muted/50 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <Icon name="Lightbulb" size={14} className="text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-muted-foreground">{software?.reason}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <div className="flex items-center space-x-1">
                    <Icon name="Download" size={12} />
                    <span>{software?.downloads}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Button
                    variant="default"
                    size="sm"
                    fullWidth
                    iconName="Download"
                    iconPosition="left"
                    className="flex-1 text-xs"
                  >
                    Download
                  </Button>
                  <Link to={`/software-detail-page?software=${encodeURIComponent(software?.name)}`}>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Eye"
                      className="text-xs"
                    >
                      View
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Personalization Notice */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-6 border border-primary/20">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="Brain" size={24} className="text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-2">
                Personalized Just for You
              </h3>
              <p className="text-muted-foreground mb-4">
                Our AI analyzes your download history, browsing patterns, and preferences to suggest software that perfectly matches your needs. The more you use SoftwareHub, the better our recommendations become.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link to="/user-dashboard">
                  <Button variant="outline" size="sm" iconName="Settings" iconPosition="left">
                    Customize Preferences
                  </Button>
                </Link>
                <Link to="/search-results?recommended=true">
                  <Button variant="default" size="sm" iconName="ArrowRight" iconPosition="right">
                    View All Recommendations
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalizedRecommendations;