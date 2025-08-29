import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CommunityCollection = ({ collection, onLike, onSave }) => {
  const [isLiked, setIsLiked] = useState(collection?.isLiked);
  const [isSaved, setIsSaved] = useState(collection?.isSaved);

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike(collection?.id, !isLiked);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    onSave(collection?.id, !isSaved);
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-elevated transition-smooth">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Image
              src={collection?.creator?.avatar}
              alt={collection?.creator?.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="font-medium text-foreground">{collection?.creator?.name}</h4>
                {collection?.creator?.isVerified && (
                  <Icon name="BadgeCheck" size={16} className="text-primary" />
                )}
                {collection?.creator?.isExpert && (
                  <span className="px-2 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full">
                    Expert
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                Created {formatDate(collection?.createdAt)} • Updated {formatDate(collection?.updatedAt)}
              </p>
            </div>
          </div>
          
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <Icon name="MoreHorizontal" size={16} />
          </Button>
        </div>

        {/* Collection Title and Description */}
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-foreground mb-2">{collection?.title}</h2>
          <p className="text-muted-foreground leading-relaxed">{collection?.description}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {collection?.tags?.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
      {/* Software Grid */}
      <div className="px-6 pb-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {collection?.software?.slice(0, 8)?.map((software, index) => (
            <Link
              key={index}
              to={`/software-detail-page?id=${software?.id}`}
              className="group block"
            >
              <div className="bg-muted/50 rounded-lg p-3 text-center hover:bg-muted transition-colors">
                <Image
                  src={software?.icon}
                  alt={software?.name}
                  className="w-10 h-10 mx-auto mb-2 rounded object-cover"
                />
                <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                  {software?.name}
                </h4>
                <div className="flex items-center justify-center space-x-1 mt-1">
                  <Icon name="Star" size={12} className="text-warning fill-current" />
                  <span className="text-xs text-muted-foreground">{software?.rating}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {collection?.software?.length > 8 && (
          <div className="mt-3 text-center">
            <Button variant="ghost" size="sm" className="text-primary">
              +{collection?.software?.length - 8} more software
            </Button>
          </div>
        )}
      </div>
      {/* Stats and Actions */}
      <div className="px-6 py-4 bg-muted/30 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>{collection?.software?.length} software</span>
            <span>•</span>
            <span>{collection?.viewCount} views</span>
            <span>•</span>
            <span>{collection?.likeCount} likes</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={`${isLiked ? 'text-error bg-error/10' : 'text-muted-foreground'}`}
            >
              <Icon name="Heart" size={16} className={`mr-1 ${isLiked ? 'fill-current' : ''}`} />
              {collection?.likeCount}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSave}
              className={`${isSaved ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}
            >
              <Icon name="Bookmark" size={16} className={`mr-1 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </Button>
            
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <Icon name="Share2" size={16} className="mr-1" />
              Share
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityCollection;