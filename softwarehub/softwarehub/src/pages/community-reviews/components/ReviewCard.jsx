import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ReviewCard = ({ review, onVote, onReport }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [userVote, setUserVote] = useState(null);

  const handleVote = (type) => {
    if (userVote === type) {
      setUserVote(null);
      onVote(review?.id, null);
    } else {
      setUserVote(type);
      onVote(review?.id, type);
    }
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Icon
        key={i}
        name={i < rating ? "Star" : "Star"}
        size={16}
        className={i < rating ? "text-warning fill-current" : "text-muted-foreground"}
      />
    ));
  };

  const shouldTruncate = review?.content?.length > 300;
  const displayContent = isExpanded || !shouldTruncate 
    ? review?.content 
    : `${review?.content?.substring(0, 300)}...`;

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-elevated transition-smooth">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Image
            src={review?.user?.avatar}
            alt={review?.user?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="font-medium text-foreground">{review?.user?.name}</h4>
              {review?.user?.isVerified && (
                <Icon name="BadgeCheck" size={16} className="text-primary" />
              )}
              {review?.user?.isExpert && (
                <span className="px-2 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full">
                  Expert
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>{review?.user?.reviewCount} reviews</span>
              <span>•</span>
              <span>{formatDate(review?.createdAt)}</span>
            </div>
          </div>
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onReport(review?.id)}
          className="text-muted-foreground hover:text-foreground"
        >
          <Icon name="MoreHorizontal" size={16} />
        </Button>
      </div>
      {/* Software Info */}
      <div className="flex items-center space-x-3 mb-4 p-3 bg-muted/50 rounded-lg">
        <Image
          src={review?.software?.icon}
          alt={review?.software?.name}
          className="w-8 h-8 rounded object-cover"
        />
        <div>
          <Link
            to={`/software-detail-page?id=${review?.software?.id}`}
            className="font-medium text-foreground hover:text-primary transition-colors"
          >
            {review?.software?.name}
          </Link>
          <p className="text-sm text-muted-foreground">Version {review?.software?.version}</p>
        </div>
      </div>
      {/* Overall Rating */}
      <div className="flex items-center space-x-3 mb-4">
        <div className="flex items-center space-x-1">
          {renderStars(review?.rating?.overall)}
        </div>
        <span className="font-semibold text-lg">{review?.rating?.overall}.0</span>
        <span className="text-muted-foreground">Overall Rating</span>
      </div>
      {/* Detailed Ratings */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Functionality</span>
          <div className="flex items-center space-x-1">
            {renderStars(review?.rating?.functionality)}
            <span className="text-sm font-medium ml-1">{review?.rating?.functionality}</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Ease of Use</span>
          <div className="flex items-center space-x-1">
            {renderStars(review?.rating?.easeOfUse)}
            <span className="text-sm font-medium ml-1">{review?.rating?.easeOfUse}</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Value</span>
          <div className="flex items-center space-x-1">
            {renderStars(review?.rating?.value)}
            <span className="text-sm font-medium ml-1">{review?.rating?.value}</span>
          </div>
        </div>
      </div>
      {/* Review Title */}
      {review?.title && (
        <h3 className="font-semibold text-foreground mb-3">{review?.title}</h3>
      )}
      {/* Review Content */}
      <div className="mb-4">
        <p className="text-foreground leading-relaxed whitespace-pre-line">
          {displayContent}
        </p>
        {shouldTruncate && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-2 p-0 h-auto text-primary hover:text-primary/80"
          >
            {isExpanded ? 'Show less' : 'Read more'}
          </Button>
        )}
      </div>
      {/* Pros and Cons */}
      {(review?.pros?.length > 0 || review?.cons?.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {review?.pros?.length > 0 && (
            <div>
              <h5 className="font-medium text-success mb-2 flex items-center">
                <Icon name="Plus" size={16} className="mr-1" />
                Pros
              </h5>
              <ul className="space-y-1">
                {review?.pros?.map((pro, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start">
                    <Icon name="Check" size={14} className="text-success mr-2 mt-0.5 flex-shrink-0" />
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {review?.cons?.length > 0 && (
            <div>
              <h5 className="font-medium text-error mb-2 flex items-center">
                <Icon name="Minus" size={16} className="mr-1" />
                Cons
              </h5>
              <ul className="space-y-1">
                {review?.cons?.map((con, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start">
                    <Icon name="X" size={14} className="text-error mr-2 mt-0.5 flex-shrink-0" />
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
      {/* Footer Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleVote('helpful')}
            className={`${userVote === 'helpful' ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}
          >
            <Icon name="ThumbsUp" size={16} className="mr-1" />
            Helpful ({review?.helpfulCount})
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleVote('unhelpful')}
            className={`${userVote === 'unhelpful' ? 'text-error bg-error/10' : 'text-muted-foreground'}`}
          >
            <Icon name="ThumbsDown" size={16} className="mr-1" />
            Not Helpful ({review?.unhelpfulCount})
          </Button>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Icon name="Share2" size={16} className="mr-1" />
            Share
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Icon name="MessageSquare" size={16} className="mr-1" />
            Reply
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;