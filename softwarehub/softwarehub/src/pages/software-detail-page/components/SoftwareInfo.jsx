import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SoftwareInfo = ({ software }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={16} className="text-warning fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="StarHalf" size={16} className="text-warning fill-current" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={16} className="text-muted-foreground" />
      );
    }

    return stars;
  };

  return (
    <div className="space-y-6">
      {/* Software Header */}
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <Image
            src={software?.icon}
            alt={`${software?.name} icon`}
            className="w-16 h-16 rounded-lg border border-border"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-foreground mb-1">{software?.name}</h1>
          <p className="text-muted-foreground mb-2">{software?.tagline}</p>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              {renderStars(software?.rating)}
              <span className="text-sm text-muted-foreground ml-1">
                ({software?.reviewCount} reviews)
              </span>
            </div>
            {software?.isTrending && (
              <div className="flex items-center space-x-1 text-sm text-warning">
                <Icon name="TrendingUp" size={14} />
                <span>Trending</span>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Developer Info */}
      <div className="bg-muted rounded-lg p-4">
        <h3 className="text-sm font-medium text-foreground mb-3">Developer Information</h3>
        <div className="flex items-center space-x-3 mb-3">
          <Image
            src={software?.developer?.avatar}
            alt={software?.developer?.name}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-medium text-foreground">{software?.developer?.name}</p>
            <p className="text-sm text-muted-foreground">{software?.developer?.website}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1 text-sm">
          <Icon name="Shield" size={14} className="text-success" />
          <span className="text-success">Verified Publisher</span>
        </div>
      </div>
      {/* System Requirements */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">System Requirements</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Operating System:</span>
            <span className="font-medium">{software?.systemRequirements?.os}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Processor:</span>
            <span className="font-medium">{software?.systemRequirements?.processor}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Memory:</span>
            <span className="font-medium">{software?.systemRequirements?.memory}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Storage:</span>
            <span className="font-medium">{software?.systemRequirements?.storage}</span>
          </div>
        </div>
      </div>
      {/* Categories & Tags */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {software?.categories?.map((category, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
            >
              {category}
            </span>
          ))}
        </div>
      </div>
      {/* Languages */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Supported Languages</h3>
        <div className="flex flex-wrap gap-2">
          {software?.languages?.map((language, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
            >
              {language}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SoftwareInfo;