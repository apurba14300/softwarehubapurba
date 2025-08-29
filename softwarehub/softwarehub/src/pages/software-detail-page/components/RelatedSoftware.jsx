import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedSoftware = ({ relatedSoftware }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={12} className="text-warning fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="StarHalf" size={12} className="text-warning fill-current" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={12} className="text-muted-foreground" />
      );
    }

    return stars;
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">You Might Also Like</h3>
      <div className="space-y-4">
        {relatedSoftware?.map((software) => (
          <div
            key={software?.id}
            className="border border-border rounded-lg p-4 hover:shadow-elevated transition-smooth cursor-pointer"
          >
            <div className="flex items-start space-x-3">
              <Image
                src={software?.icon}
                alt={`${software?.name} icon`}
                className="w-12 h-12 rounded-lg flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-foreground mb-1 truncate">{software?.name}</h4>
                <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                  {software?.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {renderStars(software?.rating)}
                    <span className="text-xs text-muted-foreground">
                      ({software?.reviews})
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {software?.category}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <Icon name="Download" size={12} />
                  <span>{software?.downloads?.toLocaleString()}</span>
                </div>
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Quick Comparison */}
      <div className="bg-muted rounded-lg p-4">
        <h4 className="font-medium text-foreground mb-3">Quick Comparison</h4>
        <div className="space-y-2">
          <Button variant="outline" size="sm" fullWidth iconName="BarChart3" iconPosition="left">
            Compare Features
          </Button>
          <Button variant="outline" size="sm" fullWidth iconName="Scale" iconPosition="left">
            Compare Alternatives
          </Button>
        </div>
      </div>
      {/* Popular Categories */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h4 className="font-medium text-foreground mb-3">Popular Categories</h4>
        <div className="space-y-2">
          {[
            { name: 'Photo Editors', count: 156 },
            { name: 'Video Players', count: 89 },
            { name: 'System Tools', count: 234 },
            { name: 'Browsers', count: 45 }
          ]?.map((category, index) => (
            <button
              key={index}
              className="flex items-center justify-between w-full text-left p-2 rounded hover:bg-muted transition-colors"
            >
              <span className="text-sm text-foreground">{category?.name}</span>
              <span className="text-xs text-muted-foreground">{category?.count}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RelatedSoftware;