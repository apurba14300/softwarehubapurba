import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ReviewFilters = ({ filters, onFilterChange, onClearFilters }) => {
  const ratingOptions = [
    { value: 'all', label: 'All Ratings' },
    { value: '5', label: '5 Stars' },
    { value: '4', label: '4+ Stars' },
    { value: '3', label: '3+ Stars' },
    { value: '2', label: '2+ Stars' },
    { value: '1', label: '1+ Stars' }
  ];

  const userTypeOptions = [
    { value: 'all', label: 'All Users' },
    { value: 'verified', label: 'Verified Users' },
    { value: 'expert', label: 'Expert Contributors' },
    { value: 'regular', label: 'Regular Users' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'highest-rated', label: 'Highest Rated' },
    { value: 'lowest-rated', label: 'Lowest Rated' },
    { value: 'most-helpful', label: 'Most Helpful' }
  ];

  const timeFrameOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'week', label: 'Past Week' },
    { value: 'month', label: 'Past Month' },
    { value: 'quarter', label: 'Past 3 Months' },
    { value: 'year', label: 'Past Year' }
  ];

  const hasActiveFilters = Object.values(filters)?.some(value => 
    value !== 'all' && value !== 'newest' && value !== ''
  );

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Filter Reviews</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name="X" size={16} className="mr-1" />
            Clear All
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Select
          label="Rating"
          options={ratingOptions}
          value={filters?.rating}
          onChange={(value) => onFilterChange('rating', value)}
          className="w-full"
        />

        <Select
          label="User Type"
          options={userTypeOptions}
          value={filters?.userType}
          onChange={(value) => onFilterChange('userType', value)}
          className="w-full"
        />

        <Select
          label="Sort By"
          options={sortOptions}
          value={filters?.sortBy}
          onChange={(value) => onFilterChange('sortBy', value)}
          className="w-full"
        />

        <Select
          label="Time Frame"
          options={timeFrameOptions}
          value={filters?.timeFrame}
          onChange={(value) => onFilterChange('timeFrame', value)}
          className="w-full"
        />
      </div>
      {/* Quick Filter Buttons */}
      <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-border">
        <span className="text-sm font-medium text-muted-foreground mr-2">Quick Filters:</span>
        <Button
          variant={filters?.userType === 'expert' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFilterChange('userType', filters?.userType === 'expert' ? 'all' : 'expert')}
        >
          <Icon name="Award" size={14} className="mr-1" />
          Expert Reviews
        </Button>
        <Button
          variant={filters?.rating === '5' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFilterChange('rating', filters?.rating === '5' ? 'all' : '5')}
        >
          <Icon name="Star" size={14} className="mr-1" />
          5 Star Reviews
        </Button>
        <Button
          variant={filters?.userType === 'verified' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFilterChange('userType', filters?.userType === 'verified' ? 'all' : 'verified')}
        >
          <Icon name="BadgeCheck" size={14} className="mr-1" />
          Verified Only
        </Button>
      </div>
    </div>
  );
};

export default ReviewFilters;