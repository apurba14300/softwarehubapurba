import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ViewToggle = ({ viewMode, onViewModeChange, resultsCount }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center space-x-4">
        <span className="text-sm text-muted-foreground">
          {resultsCount?.toLocaleString()} results found
        </span>
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-sm text-muted-foreground hidden sm:block">
          View:
        </span>
        <div className="flex items-center bg-muted rounded-lg p-1">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onViewModeChange('grid')}
            className="px-3 py-1.5"
          >
            <Icon name="Grid3X3" size={16} />
            <span className="ml-1 hidden sm:inline">Grid</span>
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onViewModeChange('list')}
            className="px-3 py-1.5"
          >
            <Icon name="List" size={16} />
            <span className="ml-1 hidden sm:inline">List</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ViewToggle;