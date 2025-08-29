import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActiveFilters = ({ filters, onRemoveFilter, onClearAll }) => {
  const getActiveFilters = () => {
    const active = [];
    
    // Price Range
    if (filters?.priceRange?.min || filters?.priceRange?.max) {
      const min = filters?.priceRange?.min || '0';
      const max = filters?.priceRange?.max || '∞';
      active?.push({
        type: 'priceRange',
        label: `Price: $${min} - $${max}`,
        value: 'priceRange'
      });
    }
    
    // Other filters
    Object.entries(filters)?.forEach(([key, values]) => {
      if (key === 'priceRange') return;
      
      if (Array.isArray(values) && values?.length > 0) {
        values?.forEach(value => {
          active?.push({
            type: key,
            label: formatFilterLabel(key, value),
            value: value
          });
        });
      }
    });
    
    return active;
  };

  const formatFilterLabel = (type, value) => {
    const labels = {
      compatibility: {
        'windows-11': 'Windows 11',
        'windows-10': 'Windows 10',
        'macos-sonoma': 'macOS Sonoma',
        'macos-ventura': 'macOS Ventura',
        'android-14': 'Android 14',
        'android-13': 'Android 13'
      },
      rating: {
        '5': '5 Stars',
        '4': '4+ Stars',
        '3': '3+ Stars',
        '2': '2+ Stars'
      },
      license: {
        'free': 'Free',
        'freemium': 'Freemium',
        'paid': 'Paid',
        'open-source': 'Open Source'
      },
      releaseDate: {
        'last-week': 'Last Week',
        'last-month': 'Last Month',
        'last-3-months': 'Last 3 Months',
        'last-year': 'Last Year'
      },
      useCase: {
        'productivity': 'Productivity',
        'creative': 'Creative',
        'gaming': 'Gaming',
        'business': 'Business',
        'education': 'Education',
        'utilities': 'Utilities'
      }
    };
    
    return labels?.[type]?.[value] || value;
  };

  const handleRemoveFilter = (filterType, filterValue) => {
    if (filterType === 'priceRange') {
      onRemoveFilter('priceRange', { min: '', max: '' });
    } else {
      const currentValues = filters?.[filterType] || [];
      const newValues = currentValues?.filter(v => v !== filterValue);
      onRemoveFilter(filterType, newValues);
    }
  };

  const activeFilters = getActiveFilters();

  if (activeFilters?.length === 0) return null;

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-foreground">
          Active Filters ({activeFilters?.length})
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          iconName="X"
          iconPosition="left"
          className="text-muted-foreground hover:text-foreground"
        >
          Clear All
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {activeFilters?.map((filter, index) => (
          <div
            key={`${filter?.type}-${filter?.value}-${index}`}
            className="flex items-center space-x-2 px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm"
          >
            <span>{filter?.label}</span>
            <button
              onClick={() => handleRemoveFilter(filter?.type, filter?.value)}
              className="flex items-center justify-center w-4 h-4 rounded-full hover:bg-primary/20 transition-smooth"
            >
              <Icon name="X" size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveFilters;