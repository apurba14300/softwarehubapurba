import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const SearchFilters = ({ filters, onFiltersChange, isOpen, onToggle }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const platformOptions = [
    { value: 'all', label: 'All Platforms' },
    { value: 'windows', label: 'Windows' },
    { value: 'mac', label: 'macOS' },
    { value: 'linux', label: 'Linux' },
    { value: 'android', label: 'Android' },
    { value: 'ios', label: 'iOS' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'productivity', label: 'Productivity' },
    { value: 'development', label: 'Development' },
    { value: 'design', label: 'Design & Graphics' },
    { value: 'multimedia', label: 'Multimedia' },
    { value: 'games', label: 'Games' },
    { value: 'utilities', label: 'Utilities' },
    { value: 'security', label: 'Security' },
    { value: 'education', label: 'Education' }
  ];

  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant' },
    { value: 'popularity', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'recent', label: 'Recently Added' },
    { value: 'downloads', label: 'Most Downloaded' }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...localFilters, [key]: value };
    setLocalFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleRatingChange = (rating, checked) => {
    const currentRatings = localFilters?.minRating || [];
    let updatedRatings;
    
    if (checked) {
      updatedRatings = [...currentRatings, rating];
    } else {
      updatedRatings = currentRatings?.filter(r => r !== rating);
    }
    
    handleFilterChange('minRating', updatedRatings);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      platform: 'all',
      category: 'all',
      sortBy: 'relevance',
      minRating: [],
      freeOnly: false,
      openSource: false
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const activeFiltersCount = Object.values(localFilters)?.filter(value => {
    if (Array.isArray(value)) return value?.length > 0;
    if (typeof value === 'boolean') return value;
    return value !== 'all' && value !== 'relevance';
  })?.length;

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={onToggle}
          iconName="Filter"
          iconPosition="left"
          className="w-full"
        >
          Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
        </Button>
      </div>
      {/* Filter Panel */}
      <div className={`bg-card border border-border rounded-lg p-4 ${
        isOpen ? 'block' : 'hidden lg:block'
      }`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Filters</h3>
          {activeFiltersCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              Clear All
            </Button>
          )}
        </div>

        <div className="space-y-6">
          {/* Sort By */}
          <div>
            <Select
              label="Sort By"
              options={sortOptions}
              value={localFilters?.sortBy || 'relevance'}
              onChange={(value) => handleFilterChange('sortBy', value)}
            />
          </div>

          {/* Platform */}
          <div>
            <Select
              label="Platform"
              options={platformOptions}
              value={localFilters?.platform || 'all'}
              onChange={(value) => handleFilterChange('platform', value)}
            />
          </div>

          {/* Category */}
          <div>
            <Select
              label="Category"
              options={categoryOptions}
              value={localFilters?.category || 'all'}
              onChange={(value) => handleFilterChange('category', value)}
            />
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Minimum Rating
            </label>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1]?.map((rating) => (
                <Checkbox
                  key={rating}
                  label={
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        {[...Array(5)]?.map((_, i) => (
                          <Icon
                            key={i}
                            name="Star"
                            size={14}
                            className={`${
                              i < rating
                                ? 'text-warning fill-current' :'text-muted-foreground'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">& up</span>
                    </div>
                  }
                  checked={(localFilters?.minRating || [])?.includes(rating)}
                  onChange={(e) => handleRatingChange(rating, e?.target?.checked)}
                />
              ))}
            </div>
          </div>

          {/* Additional Filters */}
          <div className="space-y-3">
            <Checkbox
              label="Free Software Only"
              checked={localFilters?.freeOnly || false}
              onChange={(e) => handleFilterChange('freeOnly', e?.target?.checked)}
            />
            <Checkbox
              label="Open Source Only"
              checked={localFilters?.openSource || false}
              onChange={(e) => handleFilterChange('openSource', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchFilters;