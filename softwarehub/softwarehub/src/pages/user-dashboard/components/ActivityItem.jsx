import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ActivityItem = ({ activity }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'download': return 'Download';
      case 'review': return 'MessageSquare';
      case 'wishlist': return 'Heart';
      case 'update': return 'RefreshCw';
      case 'install': return 'CheckCircle';
      default: return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'download': return 'text-primary';
      case 'review': return 'text-accent';
      case 'wishlist': return 'text-error';
      case 'update': return 'text-warning';
      case 'install': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="flex items-start space-x-3 p-3 hover:bg-muted/50 rounded-lg transition-colors">
      <div className={`p-2 rounded-full bg-muted ${getActivityColor(activity?.type)}`}>
        <Icon name={getActivityIcon(activity?.type)} size={14} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2">
          {activity?.software && (
            <div className="w-6 h-6 rounded overflow-hidden flex-shrink-0">
              <Image 
                src={activity?.software?.icon} 
                alt={activity?.software?.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="flex-1">
            <p className="text-sm text-foreground">
              {activity?.description}
              {activity?.software && (
                <Link 
                  to={`/software-detail-page?id=${activity?.software?.id}`}
                  className="text-primary hover:underline ml-1"
                >
                  {activity?.software?.name}
                </Link>
              )}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {formatTimeAgo(activity?.timestamp)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityItem;