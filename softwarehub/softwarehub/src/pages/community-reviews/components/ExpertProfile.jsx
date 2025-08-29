import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ExpertProfile = ({ expert, onFollow }) => {
  const [isFollowing, setIsFollowing] = useState(expert?.isFollowing);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    onFollow(expert?.id, !isFollowing);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-elevated transition-smooth">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Image
              src={expert?.avatar}
              alt={expert?.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
              <Icon name="Award" size={12} className="text-white" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-lg font-semibold text-foreground">{expert?.name}</h3>
              <Icon name="BadgeCheck" size={18} className="text-primary" />
            </div>
            <p className="text-muted-foreground mb-2">{expert?.title}</p>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>{expert?.reviewCount} reviews</span>
              <span>•</span>
              <span>{expert?.followerCount} followers</span>
              <span>•</span>
              <span>Joined {expert?.joinedDate}</span>
            </div>
          </div>
        </div>
        
        <Button
          variant={isFollowing ? "outline" : "default"}
          size="sm"
          onClick={handleFollow}
          iconName={isFollowing ? "UserMinus" : "UserPlus"}
          iconPosition="left"
        >
          {isFollowing ? 'Following' : 'Follow'}
        </Button>
      </div>
      {/* Bio */}
      <p className="text-foreground mb-4 leading-relaxed">{expert?.bio}</p>
      {/* Expertise Areas */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-muted-foreground mb-2">Expertise Areas</h4>
        <div className="flex flex-wrap gap-2">
          {expert?.expertiseAreas?.map((area, index) => (
            <span
              key={index}
              className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-muted/50 rounded-lg">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">{expert?.avgRating}</div>
          <div className="text-sm text-muted-foreground">Avg Rating</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">{expert?.helpfulVotes}</div>
          <div className="text-sm text-muted-foreground">Helpful Votes</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">{expert?.reputationScore}</div>
          <div className="text-sm text-muted-foreground">Reputation</div>
        </div>
      </div>
      {/* Recent Reviews */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-muted-foreground mb-3">Recent Reviews</h4>
        <div className="space-y-3">
          {expert?.recentReviews?.map((review, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
              <Image
                src={review?.software?.icon}
                alt={review?.software?.name}
                className="w-8 h-8 rounded object-cover"
              />
              <div className="flex-1 min-w-0">
                <Link
                  to={`/software-detail-page?id=${review?.software?.id}`}
                  className="font-medium text-foreground hover:text-primary transition-colors truncate block"
                >
                  {review?.software?.name}
                </Link>
                <div className="flex items-center space-x-2 mt-1">
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={12}
                        className={i < review?.rating ? "text-warning fill-current" : "text-muted-foreground"}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">{review?.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Actions */}
      <div className="flex items-center space-x-2">
        <Button variant="outline" size="sm" fullWidth>
          <Icon name="MessageSquare" size={16} className="mr-2" />
          View All Reviews
        </Button>
        <Button variant="ghost" size="sm">
          <Icon name="Share2" size={16} />
        </Button>
      </div>
    </div>
  );
};

export default ExpertProfile;