import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecommendationCard = ({ software, reason, onAddToWishlist, onDismiss }) => {
  const getReasonIcon = (reason) => {
    switch (reason) {
      case 'similar': return 'Users';
      case 'trending': return 'TrendingUp';
      case 'category': return 'Grid3X3';
      case 'new': return 'Sparkles';
      default: return 'Lightbulb';
    }
  };

  const getReasonText = (reason) => {
    switch (reason) {
      case 'similar': return 'Users like you also downloaded';
      case 'trending': return 'Trending in your category';
      case 'category': return 'Popular in your interests';
      case 'new': return 'New release';
      default: return 'Recommended for you';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-soft transition-smooth">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name={getReasonIcon(reason)} size={14} className="text-accent" />
          <span className="text-xs text-accent font-medium">
            {getReasonText(reason)}
          </span>
        </div>
        <Button 
          variant="ghost" 
          size="xs" 
          iconName="X"
          onClick={() => onDismiss(software?.id)}
        />
      </div>
      <div className="flex items-start space-x-3">
        <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
          <Image 
            src={software?.icon} 
            alt={software?.name}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <Link 
            to={`/software-detail-page?id=${software?.id}`}
            className="font-medium text-foreground hover:text-primary transition-colors text-sm"
          >
            {software?.name}
          </Link>
          <p className="text-xs text-muted-foreground mt-1">
            {software?.category} • {software?.size}
          </p>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {software?.description}
          </p>
          
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center space-x-3 text-xs text-muted-foreground">
              <span className="flex items-center">
                <Icon name="Star" size={10} className="mr-1" />
                {software?.rating}
              </span>
              <span className="flex items-center">
                <Icon name="Download" size={10} className="mr-1" />
                {software?.downloads}
              </span>
            </div>
            
            <div className="flex items-center space-x-1">
              <Button 
                variant="ghost" 
                size="xs" 
                iconName="Heart"
                onClick={() => onAddToWishlist(software?.id)}
              />
              <Button 
                variant="default" 
                size="xs" 
                iconName="Download"
              >
                Get
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;