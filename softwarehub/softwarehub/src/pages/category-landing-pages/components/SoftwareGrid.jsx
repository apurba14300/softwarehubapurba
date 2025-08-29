import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';

const SoftwareGrid = ({ 
  software, 
  viewMode, 
  onViewModeChange, 
  sortBy, 
  onSortChange,
  loading,
  hasMore,
  onLoadMore 
}) => {
  const [downloadingIds, setDownloadingIds] = useState(new Set());

  const handleDownload = async (softwareId, e) => {
    e?.preventDefault();
    e?.stopPropagation();
    
    setDownloadingIds(prev => new Set([...prev, softwareId]));
    
    // Simulate download process
    setTimeout(() => {
      setDownloadingIds(prev => {
        const newSet = new Set(prev);
        newSet?.delete(softwareId);
        return newSet;
      });
    }, 2000);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={12} className="text-warning fill-current" />
      );
    }
    
    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="Star" size={12} className="text-warning fill-current opacity-50" />
      );
    }
    
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={12} className="text-muted-foreground" />
      );
    }
    
    return stars;
  };

  const sortOptions = [
    { value: 'popularity', label: 'Most Popular' },
    { value: 'newest', label: 'Newest First' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'downloads', label: 'Most Downloaded' },
    { value: 'name', label: 'Name A-Z' }
  ];

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">
            {software?.length} software found
          </span>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            {sortOptions?.map(option => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
          
          {/* View Mode Toggle */}
          <div className="flex items-center bg-muted rounded-lg p-1">
            <button
              onClick={() => onViewModeChange('grid')}
              className={`p-2 rounded-md transition-smooth ${
                viewMode === 'grid' ?'bg-background text-foreground shadow-soft' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name="Grid3X3" size={16} />
            </button>
            <button
              onClick={() => onViewModeChange('list')}
              className={`p-2 rounded-md transition-smooth ${
                viewMode === 'list' ?'bg-background text-foreground shadow-soft' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name="List" size={16} />
            </button>
          </div>
        </div>
      </div>
      {/* Software Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {software?.map((item) => (
            <Link
              key={item?.id}
              to="/software-detail-page"
              className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-elevated transition-smooth"
            >
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={item?.screenshot}
                  alt={`${item?.name} screenshot`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
                {item?.isNew && (
                  <div className="absolute top-3 left-3 px-2 py-1 bg-success text-success-foreground text-xs font-medium rounded-full">
                    New
                  </div>
                )}
                {item?.isEditorChoice && (
                  <div className="absolute top-3 right-3 px-2 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                    Editor's Choice
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Image
                      src={item?.icon}
                      alt={`${item?.name} icon`}
                      className="w-8 h-8 rounded-lg"
                    />
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-smooth">
                        {item?.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">{item?.developer}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    item?.price === 'Free' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                  }`}>
                    {item?.price}
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {item?.description}
                </p>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    {renderStars(item?.rating)}
                    <span className="text-xs text-muted-foreground ml-1">
                      ({item?.reviewCount})
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {item?.downloads} downloads
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  {item?.tags?.slice(0, 2)?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <Button
                  variant="default"
                  size="sm"
                  fullWidth
                  loading={downloadingIds?.has(item?.id)}
                  iconName="Download"
                  iconPosition="left"
                  onClick={(e) => handleDownload(item?.id, e)}
                >
                  {downloadingIds?.has(item?.id) ? 'Downloading...' : 'Download'}
                </Button>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {software?.map((item) => (
            <Link
              key={item?.id}
              to="/software-detail-page"
              className="group bg-card border border-border rounded-xl p-4 hover:shadow-elevated transition-smooth block"
            >
              <div className="flex items-start space-x-4">
                <Image
                  src={item?.icon}
                  alt={`${item?.name} icon`}
                  className="w-16 h-16 rounded-xl flex-shrink-0"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-smooth">
                          {item?.name}
                        </h3>
                        {item?.isNew && (
                          <span className="px-2 py-1 bg-success text-success-foreground text-xs font-medium rounded-full">
                            New
                          </span>
                        )}
                        {item?.isEditorChoice && (
                          <span className="px-2 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                            Editor's Choice
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{item?.developer}</p>
                    </div>
                    <span className={`text-sm px-3 py-1 rounded-full ${
                      item?.price === 'Free' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                    }`}>
                      {item?.price}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {item?.description}
                  </p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        {renderStars(item?.rating)}
                        <span className="text-xs text-muted-foreground ml-1">
                          {item?.rating} ({item?.reviewCount})
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {item?.downloads} downloads
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {item?.tags?.slice(0, 3)?.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <Button
                      variant="default"
                      size="sm"
                      loading={downloadingIds?.has(item?.id)}
                      iconName="Download"
                      iconPosition="left"
                      onClick={(e) => handleDownload(item?.id, e)}
                    >
                      {downloadingIds?.has(item?.id) ? 'Downloading...' : 'Download'}
                    </Button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
      {/* Load More */}
      {hasMore && (
        <div className="text-center pt-8">
          <Button
            variant="outline"
            loading={loading}
            onClick={onLoadMore}
            iconName="ChevronDown"
            iconPosition="right"
          >
            {loading ? 'Loading...' : 'Load More Software'}
          </Button>
        </div>
      )}
    </div>
  );
};

export default SoftwareGrid;