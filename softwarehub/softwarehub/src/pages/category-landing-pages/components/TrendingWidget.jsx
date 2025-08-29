import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';

const TrendingWidget = ({ selectedCategory }) => {
  const trendingData = {
    'windows-software': [
      {
        id: 1,
        name: 'Visual Studio Code',
        developer: 'Microsoft',
        icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=48&h=48&fit=crop&crop=center',
        trend: '+245%',
        downloads: '2.3M',
        rating: 4.8,
        isRising: true
      },
      {
        id: 2,
        name: 'Discord',
        developer: 'Discord Inc.',
        icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=48&h=48&fit=crop&crop=center',
        trend: '+189%',
        downloads: '1.8M',
        rating: 4.6,
        isRising: true
      },
      {
        id: 3,
        name: 'OBS Studio',
        developer: 'OBS Project',
        icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=48&h=48&fit=crop&crop=center',
        trend: '+156%',
        downloads: '1.2M',
        rating: 4.7,
        isRising: true
      },
      {
        id: 4,
        name: 'Figma Desktop',
        developer: 'Figma Inc.',
        icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=48&h=48&fit=crop&crop=center',
        trend: '+134%',
        downloads: '987K',
        rating: 4.9,
        isRising: true
      },
      {
        id: 5,
        name: 'Notion',
        developer: 'Notion Labs',
        icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=48&h=48&fit=crop&crop=center',
        trend: '+98%',
        downloads: '756K',
        rating: 4.5,
        isRising: true
      }
    ],
    'mac-software': [
      {
        id: 6,
        name: 'Arc Browser',
        developer: 'The Browser Company',
        icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=48&h=48&fit=crop&crop=center',
        trend: '+312%',
        downloads: '1.5M',
        rating: 4.8,
        isRising: true
      },
      {
        id: 7,
        name: 'CleanMyMac X',
        developer: 'MacPaw Inc.',
        icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=48&h=48&fit=crop&crop=center',
        trend: '+198%',
        downloads: '892K',
        rating: 4.6,
        isRising: true
      },
      {
        id: 8,
        name: 'Raycast',
        developer: 'Raycast Technologies',
        icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=48&h=48&fit=crop&crop=center',
        trend: '+167%',
        downloads: '634K',
        rating: 4.9,
        isRising: true
      }
    ],
    'android-apps': [
      {
        id: 9,
        name: 'BeReal',
        developer: 'BeReal',
        icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=48&h=48&fit=crop&crop=center',
        trend: '+456%',
        downloads: '12.3M',
        rating: 4.2,
        isRising: true
      },
      {
        id: 10,
        name: 'ChatGPT',
        developer: 'OpenAI',
        icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=48&h=48&fit=crop&crop=center',
        trend: '+389%',
        downloads: '8.7M',
        rating: 4.7,
        isRising: true
      },
      {
        id: 11,
        name: 'Threads',
        developer: 'Meta',
        icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=48&h=48&fit=crop&crop=center',
        trend: '+234%',
        downloads: '5.2M',
        rating: 4.1,
        isRising: true
      }
    ],
    'utilities': [
      {
        id: 12,
        name: 'PowerToys',
        developer: 'Microsoft',
        icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=48&h=48&fit=crop&crop=center',
        trend: '+278%',
        downloads: '1.9M',
        rating: 4.8,
        isRising: true
      },
      {
        id: 13,
        name: 'Everything',
        developer: 'voidtools',
        icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=48&h=48&fit=crop&crop=center',
        trend: '+156%',
        downloads: '1.1M',
        rating: 4.9,
        isRising: true
      },
      {
        id: 14,
        name: 'Wireshark',
        developer: 'Wireshark Foundation',
        icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=48&h=48&fit=crop&crop=center',
        trend: '+123%',
        downloads: '743K',
        rating: 4.6,
        isRising: true
      }
    ]
  };

  const trending = trendingData?.[selectedCategory] || [];

  if (trending?.length === 0) return null;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    
    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={10} className="text-warning fill-current" />
      );
    }
    
    if (rating % 1 !== 0) {
      stars?.push(
        <Icon key="half" name="Star" size={10} className="text-warning fill-current opacity-50" />
      );
    }
    
    return stars;
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-success to-trust rounded-lg flex items-center justify-center">
            <Icon name="TrendingUp" size={16} color="white" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Trending Now</h3>
            <p className="text-xs text-muted-foreground">Most popular this week</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" iconName="ExternalLink">
          View All
        </Button>
      </div>
      <div className="space-y-3">
        {trending?.slice(0, 5)?.map((item, index) => (
          <Link
            key={item?.id}
            to="/software-detail-page"
            className="group flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/50 transition-smooth"
          >
            <div className="flex items-center justify-center w-6 h-6 text-xs font-semibold text-muted-foreground">
              {index + 1}
            </div>
            
            <Image
              src={item?.icon}
              alt={`${item?.name} icon`}
              className="w-10 h-10 rounded-lg flex-shrink-0"
            />
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-foreground text-sm group-hover:text-primary transition-smooth truncate">
                  {item?.name}
                </h4>
                <div className="flex items-center space-x-1 text-success">
                  <Icon name="TrendingUp" size={12} />
                  <span className="text-xs font-medium">{item?.trend}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-1">
                <p className="text-xs text-muted-foreground truncate">
                  {item?.developer}
                </p>
                <div className="flex items-center space-x-1">
                  {renderStars(item?.rating)}
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-muted-foreground">
                  {item?.downloads} downloads
                </span>
                {item?.isRising && (
                  <div className="flex items-center space-x-1 text-success">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                    <span className="text-xs">Rising</span>
                  </div>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <Button variant="outline" size="sm" fullWidth iconName="BarChart3" iconPosition="left">
          View Trending Analytics
        </Button>
      </div>
    </div>
  );
};

export default TrendingWidget;