import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const DownloadHistoryCard = ({ software }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'installed': return 'text-success bg-success/10';
      case 'pending': return 'text-warning bg-warning/10';
      case 'failed': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'installed': return 'CheckCircle';
      case 'pending': return 'Clock';
      case 'failed': return 'XCircle';
      default: return 'Download';
    }
  };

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
                Version {software?.version} • {software?.size}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Downloaded {software?.downloadDate}
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(software?.status)}`}>
                <Icon name={getStatusIcon(software?.status)} size={12} className="mr-1" />
                {software?.status}
              </span>
            </div>
          </div>
          
          {software?.hasUpdate && (
            <div className="mt-3 p-2 bg-warning/10 border border-warning/20 rounded-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Icon name="AlertCircle" size={16} className="text-warning mr-2" />
                  <span className="text-sm text-warning font-medium">
                    Update available: v{software?.latestVersion}
                  </span>
                </div>
                <Button variant="outline" size="xs" iconName="Download">
                  Update
                </Button>
              </div>
            </div>
          )}
          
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
            </div>
            
            <div className="flex items-center space-x-1">
              <Button variant="ghost" size="xs" iconName="ExternalLink">
                Open
              </Button>
              <Button variant="ghost" size="xs" iconName="Trash2">
                Remove
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadHistoryCard;