import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const WishlistCard = ({ software, onRemove, onDownload }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-soft transition-smooth">
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
          <Image 
            src={software?.icon} 
            alt={software?.name}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <Link 
                to={`/software-detail-page?id=${software?.id}`}
                className="font-medium text-foreground hover:text-primary transition-colors"
              >
                {software?.name}
              </Link>
              <p className="text-sm text-muted-foreground mt-1">
                {software?.category} • {software?.size}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Added {software?.addedDate}
              </p>
            </div>
            
            <Button 
              variant="ghost" 
              size="xs" 
              iconName="X"
              onClick={() => onRemove(software?.id)}
            />
          </div>
          
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
            {software?.description}
          </p>
          
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <span className="flex items-center">
                <Icon name="Star" size={12} className="mr-1" />
                {software?.rating}
              </span>
              <span className="flex items-center">
                <Icon name="Download" size={12} className="mr-1" />
                {software?.downloads}
              </span>
              {software?.price && (
                <span className="flex items-center">
                  <Icon name="DollarSign" size={12} className="mr-1" />
                  {software?.price}
                </span>
              )}
            </div>
            
            <Button 
              variant="default" 
              size="xs" 
              iconName="Download"
              onClick={() => onDownload(software?.id)}
            >
              Download
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WishlistCard;