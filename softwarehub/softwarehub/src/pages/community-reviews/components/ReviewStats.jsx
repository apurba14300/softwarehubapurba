import React from 'react';
import Icon from '../../../components/AppIcon';

const ReviewStats = ({ stats }) => {
  const renderStarBar = (rating, count, total) => {
    const percentage = total > 0 ? (count / total) * 100 : 0;
    
    return (
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-1 w-16">
          <span className="text-sm font-medium text-foreground">{rating}</span>
          <Icon name="Star" size={14} className="text-warning fill-current" />
        </div>
        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-warning rounded-full transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="text-sm text-muted-foreground w-12 text-right">{count}</span>
      </div>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Review Statistics</h3>
      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="text-center">
          <div className="text-3xl font-bold text-foreground mb-1">{stats?.averageRating}</div>
          <div className="flex items-center justify-center space-x-1 mb-2">
            {Array.from({ length: 5 }, (_, i) => (
              <Icon
                key={i}
                name="Star"
                size={18}
                className={i < Math.floor(stats?.averageRating) ? "text-warning fill-current" : "text-muted-foreground"}
              />
            ))}
          </div>
          <div className="text-sm text-muted-foreground">Average Rating</div>
        </div>
        
        <div className="text-center">
          <div className="text-3xl font-bold text-foreground mb-1">{stats?.totalReviews?.toLocaleString()}</div>
          <div className="text-sm text-muted-foreground">Total Reviews</div>
        </div>
        
        <div className="text-center">
          <div className="text-3xl font-bold text-foreground mb-1">{stats?.responseRate}%</div>
          <div className="text-sm text-muted-foreground">Response Rate</div>
        </div>
      </div>
      {/* Rating Distribution */}
      <div className="mb-8">
        <h4 className="font-medium text-foreground mb-4">Rating Distribution</h4>
        <div className="space-y-3">
          {[5, 4, 3, 2, 1]?.map(rating => 
            renderStarBar(rating, stats?.ratingDistribution?.[rating], stats?.totalReviews)
          )}
        </div>
      </div>
      {/* Review Trends */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-medium text-foreground mb-4">Recent Activity</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">This Week</span>
              <span className="text-sm font-medium text-foreground">{stats?.weeklyReviews} reviews</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">This Month</span>
              <span className="text-sm font-medium text-foreground">{stats?.monthlyReviews} reviews</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Growth Rate</span>
              <span className={`text-sm font-medium ${stats?.growthRate >= 0 ? 'text-success' : 'text-error'}`}>
                {stats?.growthRate >= 0 ? '+' : ''}{stats?.growthRate}%
              </span>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="font-medium text-foreground mb-4">User Engagement</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Verified Reviews</span>
              <span className="text-sm font-medium text-foreground">{stats?.verifiedPercentage}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Expert Reviews</span>
              <span className="text-sm font-medium text-foreground">{stats?.expertReviews}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Helpful Votes</span>
              <span className="text-sm font-medium text-foreground">{stats?.totalHelpfulVotes?.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewStats;