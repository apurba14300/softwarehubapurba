import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  isOpen, 
  onToggle,
  activeFiltersCount 
}) => {
  const handlePriceRangeChange = (field, value) => {
    onFilterChange('priceRange', {
      ...filters?.priceRange,
      [field]: value
    });
  };

  const handleCheckboxChange = (filterType, value, checked) => {
    const currentValues = filters?.[filterType] || [];
    if (checked) {
      onFilterChange(filterType, [...currentValues, value]);
    } else {
      onFilterChange(filterType, currentValues?.filter(v => v !== value));
    }
  };

  const filterSections = [
    {
      title: 'Compatibility',
      key: 'compatibility',
      type: 'checkbox',
      options: [
        { value: 'windows-11', label: 'Windows 11', count: 1247 },
        { value: 'windows-10', label: 'Windows 10', count: 2156 },
        { value: 'macos-sonoma', label: 'macOS Sonoma', count: 892 },
        { value: 'macos-ventura', label: 'macOS Ventura', count: 1034 },
        { value: 'android-14', label: 'Android 14', count: 567 },
        { value: 'android-13', label: 'Android 13', count: 743 }
      ]
    },
    {
      title: 'User Rating',
      key: 'rating',
      type: 'checkbox',
      options: [
        { value: '5', label: '5 Stars', count: 234 },
        { value: '4', label: '4+ Stars', count: 567 },
        { value: '3', label: '3+ Stars', count: 891 },
        { value: '2', label: '2+ Stars', count: 1123 }
      ]
    },
    {
      title: 'License Type',
      key: 'license',
      type: 'checkbox',
      options: [
        { value: 'free', label: 'Free', count: 1456 },
        { value: 'freemium', label: 'Freemium', count: 678 },
        { value: 'paid', label: 'Paid', count: 892 },
        { value: 'open-source', label: 'Open Source', count: 345 }
      ]
    },
    {
      title: 'Release Date',
      key: 'releaseDate',
      type: 'checkbox',
      options: [
        { value: 'last-week', label: 'Last Week', count: 23 },
        { value: 'last-month', label: 'Last Month', count: 89 },
        { value: 'last-3-months', label: 'Last 3 Months', count: 234 },
        { value: 'last-year', label: 'Last Year', count: 567 }
      ]
    },
    {
      title: 'Use Case',
      key: 'useCase',
      type: 'checkbox',
      options: [
        { value: 'productivity', label: 'Productivity', count: 456 },
        { value: 'creative', label: 'Creative', count: 234 },
        { value: 'gaming', label: 'Gaming', count: 345 },
        { value: 'business', label: 'Business', count: 567 },
        { value: 'education', label: 'Education', count: 123 },
        { value: 'utilities', label: 'Utilities', count: 789 }
      ]
    }
  ];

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
      {/* Filter Sidebar */}
      <div className={`${
        isOpen ? 'block' : 'hidden'
      } lg:block fixed lg:relative inset-0 lg:inset-auto z-50 lg:z-auto`}>
        {/* Mobile Overlay */}
        <div 
          className="lg:hidden fixed inset-0 bg-black/50"
          onClick={onToggle}
        />
        
        {/* Filter Panel */}
        <div className="fixed lg:relative right-0 lg:right-auto top-0 h-full w-80 lg:w-full bg-background lg:bg-transparent border-l lg:border-l-0 border-border overflow-y-auto">
          <div className="p-4 lg:p-0">
            {/* Mobile Header */}
            <div className="lg:hidden flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Filters</h3>
              <Button variant="ghost" size="icon" onClick={onToggle}>
                <Icon name="X" size={20} />
              </Button>
            </div>

            {/* Clear Filters */}
            {activeFiltersCount > 0 && (
              <div className="mb-6">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onClearFilters}
                  iconName="RotateCcw"
                  iconPosition="left"
                  className="w-full"
                >
                  Clear All Filters ({activeFiltersCount})
                </Button>
              </div>
            )}

            {/* Price Range */}
            <div className="mb-6">
              <h4 className="font-medium text-foreground mb-3">Price Range</h4>
              <div className="space-y-3">
                <Input
                  type="number"
                  placeholder="Min price"
                  value={filters?.priceRange?.min || ''}
                  onChange={(e) => handlePriceRangeChange('min', e?.target?.value)}
                />
                <Input
                  type="number"
                  placeholder="Max price"
                  value={filters?.priceRange?.max || ''}
                  onChange={(e) => handlePriceRangeChange('max', e?.target?.value)}
                />
              </div>
            </div>

            {/* Filter Sections */}
            {filterSections?.map((section) => (
              <div key={section?.key} className="mb-6">
                <h4 className="font-medium text-foreground mb-3">{section?.title}</h4>
                <div className="space-y-2">
                  {section?.options?.map((option) => (
                    <Checkbox
                      key={option?.value}
                      label={
                        <div className="flex items-center justify-between w-full">
                          <span>{option?.label}</span>
                          <span className="text-xs text-muted-foreground">
                            {option?.count}
                          </span>
                        </div>
                      }
                      checked={(filters?.[section?.key] || [])?.includes(option?.value)}
                      onChange={(e) => handleCheckboxChange(section?.key, option?.value, e?.target?.checked)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;