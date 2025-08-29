import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SoftwareCard = ({ software, viewMode = 'grid' }) => {
  const {
    id,
    name,
    developer,
    category,
    rating,
    reviewCount,
    downloads,
    price,
    screenshot,
    icon,
    description,
    platforms,
    size,
    version,
    isVerified,
    isFeatured
  } = software;

  const formatDownloads = (count) => {
    if (count >= 1000000) return `${(count / 1000000)?.toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000)?.toFixed(1)}K`;
    return count?.toString();
  };

  const renderRating = () => (
    <div className="flex items-center space-x-1">
      <div className="flex items-center">
        {[...Array(5)]?.map((_, i) => (
          <Icon
            key={i}
            name="Star"
            size={14}
            className={`${
              i < Math.floor(rating)
                ? 'text-warning fill-current' :'text-muted-foreground'
            }`}
          />
        ))}
      </div>
      <span className="text-sm text-muted-foreground">
        {rating} ({formatDownloads(reviewCount)})
      </span>
    </div>
  );

  const renderPlatforms = () => (
    <div className="flex items-center space-x-1">
      {platforms?.map((platform) => (
        <div
          key={platform}
          className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground"
        >
          {platform}
        </div>
      ))}
    </div>
  );

  if (viewMode === 'list') {
    return (
      <div className="bg-card border border-border rounded-lg p-4 hover:shadow-elevated transition-smooth">
        <div className="flex items-start space-x-4">
          {/* Icon */}
          <div className="flex-shrink-0">
            <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden">
              <Image
                src={icon}
                alt={`${name} icon`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <Link
                    to={`/software-detail-page?id=${id}`}
                    className="text-lg font-semibold text-foreground hover:text-primary transition-smooth"
                  >
                    {name}
                  </Link>
                  {isVerified && (
                    <Icon
                      name="BadgeCheck"
                      size={16}
                      className="text-success"
                    />
                  )}
                  {isFeatured && (
                    <span className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded-full">
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-1">
                  by {developer} • {category}
                </p>
                {renderRating()}
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold text-foreground mb-1">
                  {price === 0 ? 'Free' : `$${price}`}
                </div>
                <Button variant="default" size="sm" iconName="Download">
                  Download
                </Button>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {description}
            </p>

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center space-x-4">
                <span>{formatDownloads(downloads)} downloads</span>
                <span>v{version}</span>
                <span>{size}</span>
              </div>
              {renderPlatforms()}
            </div>
          </div>

          {/* Screenshot */}
          <div className="hidden md:block flex-shrink-0">
            <div className="w-32 h-20 bg-muted rounded-lg overflow-hidden">
              <Image
                src={screenshot}
                alt={`${name} screenshot`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-elevated transition-smooth group">
      {/* Screenshot */}
      <div className="relative h-48 bg-muted overflow-hidden">
        <Image
          src={screenshot}
          alt={`${name} screenshot`}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
        />
        {isFeatured && (
          <div className="absolute top-2 left-2">
            <span className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded-full">
              Featured
            </span>
          </div>
        )}
        <div className="absolute top-2 right-2">
          <div className="text-sm font-medium text-white bg-black/50 px-2 py-1 rounded">
            {price === 0 ? 'Free' : `$${price}`}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start space-x-3 mb-3">
          <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden flex-shrink-0">
            <Image
              src={icon}
              alt={`${name} icon`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <Link
                to={`/software-detail-page?id=${id}`}
                className="text-lg font-semibold text-foreground hover:text-primary transition-smooth line-clamp-1"
              >
                {name}
              </Link>
              {isVerified && (
                <Icon
                  name="BadgeCheck"
                  size={16}
                  className="text-success flex-shrink-0"
                />
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              by {developer}
            </p>
            {renderRating()}
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {description}
        </p>

        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-muted-foreground">
            {formatDownloads(downloads)} downloads
          </span>
          {renderPlatforms()}
        </div>

        <Button
          variant="default"
          fullWidth
          iconName="Download"
          iconPosition="left"
        >
          Download
        </Button>
      </div>
    </div>
  );
};

export default SoftwareCard;