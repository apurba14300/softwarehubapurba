import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import CategoryHero from './components/CategoryHero';
import CategoryTabs from './components/CategoryTabs';
import FilterSidebar from './components/FilterSidebar';
import SoftwareGrid from './components/SoftwareGrid';
import FeaturedCollections from './components/FeaturedCollections';
import TrendingWidget from './components/TrendingWidget';
import ActiveFilters from './components/ActiveFilters';

const CategoryLandingPages = () => {
  const [selectedCategory, setSelectedCategory] = useState('windows-software');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('popularity');
  const [filters, setFilters] = useState({});
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const categories = [
    {
      id: 'windows-software',
      name: 'Windows Software',
      icon: 'Monitor',
      softwareCount: 12847,
      description: `Discover the best Windows applications for productivity, creativity, gaming, and system optimization. From essential utilities to professional-grade software, find everything you need to enhance your Windows experience.`,
      heroImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop&crop=center',
      popularTags: ['Productivity', 'Gaming', 'Creative', 'Utilities', 'Business']
    },
    {
      id: 'mac-software',
      name: 'Mac Software',
      icon: 'Command',
      softwareCount: 8934,
      description: `Explore premium Mac applications designed specifically for macOS. From native productivity tools to creative powerhouses, discover software that leverages the full potential of your Mac.`,
      heroImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=450&fit=crop&crop=center',
      popularTags: ['Creative', 'Productivity', 'Development', 'Media', 'Design']
    },
    {
      id: 'android-apps',
      name: 'Android Apps',
      icon: 'Smartphone',
      softwareCount: 15672,
      description: `Find the best Android applications for your mobile device. From productivity apps to entertainment, social media to utilities, discover apps that enhance your mobile experience.`,
      heroImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=450&fit=crop&crop=center',
      popularTags: ['Social', 'Entertainment', 'Productivity', 'Games', 'Lifestyle']
    },
    {
      id: 'utilities',
      name: 'Utilities',
      icon: 'Settings',
      softwareCount: 6789,
      description: `Essential system utilities and tools to optimize, secure, and maintain your devices. From file managers to system cleaners, find the utilities that keep your system running smoothly.`,
      heroImage: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&h=450&fit=crop&crop=center',
      popularTags: ['System', 'Security', 'File Management', 'Network', 'Maintenance']
    }
  ];

  const mockSoftware = [
    {
      id: 1,
      name: 'Visual Studio Code',
      developer: 'Microsoft Corporation',
      description: 'A lightweight but powerful source code editor which runs on your desktop and is available for Windows, macOS and Linux.',
      icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center',
      screenshot: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=225&fit=crop&crop=center',
      rating: 4.8,
      reviewCount: 12847,
      downloads: '2.3M',
      price: 'Free',
      tags: ['Development', 'Code Editor', 'Microsoft'],
      isNew: false,
      isEditorChoice: true
    },
    {
      id: 2,
      name: 'Adobe Photoshop',
      developer: 'Adobe Inc.',
      description: 'The industry-standard raster graphics editor used by design professionals worldwide for photo editing, compositing, and digital art.',
      icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center',
      screenshot: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=400&h=225&fit=crop&crop=center',
      rating: 4.6,
      reviewCount: 8934,
      downloads: '1.8M',
      price: '$20.99/mo',
      tags: ['Creative', 'Photo Editing', 'Design'],
      isNew: false,
      isEditorChoice: true
    },
    {
      id: 3,
      name: 'Discord',
      developer: 'Discord Inc.',
      description: 'A voice, video and text communication service to talk and hang out with your friends and communities.',
      icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center',
      screenshot: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=400&h=225&fit=crop&crop=center',
      rating: 4.4,
      reviewCount: 15672,
      downloads: '5.2M',
      price: 'Free',
      tags: ['Communication', 'Gaming', 'Social'],
      isNew: true,
      isEditorChoice: false
    },
    {
      id: 4,
      name: 'Notion',
      developer: 'Notion Labs, Inc.',
      description: 'A new tool that blends your everyday work apps into one. Its the all-in-one workspace for you and your team.',
      icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center',
      screenshot: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=225&fit=crop&crop=center',
      rating: 4.7,
      reviewCount: 6789,
      downloads: '1.2M',
      price: 'Freemium',
      tags: ['Productivity', 'Notes', 'Collaboration'],
      isNew: false,
      isEditorChoice: true
    },
    {
      id: 5,
      name: 'OBS Studio',
      developer: 'OBS Project',
      description: 'Free and open source software for video recording and live streaming. Download and start streaming quickly and easily.',
      icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center',
      screenshot: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=400&h=225&fit=crop&crop=center',
      rating: 4.5,
      reviewCount: 4567,
      downloads: '987K',
      price: 'Free',
      tags: ['Streaming', 'Recording', 'Broadcasting'],
      isNew: true,
      isEditorChoice: false
    },
    {
      id: 6,
      name: 'Figma',
      developer: 'Figma, Inc.',
      description: 'A collaborative interface design tool that runs in the browser and enables real-time collaboration.',
      icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center',
      screenshot: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=400&h=225&fit=crop&crop=center',
      rating: 4.9,
      reviewCount: 3456,
      downloads: '756K',
      price: 'Freemium',
      tags: ['Design', 'UI/UX', 'Collaboration'],
      isNew: false,
      isEditorChoice: true
    },
    {
      id: 7,
      name: 'Spotify',
      developer: 'Spotify AB',
      description: 'A digital music service that gives you access to millions of songs, podcasts and videos from artists all over the world.',
      icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center',
      screenshot: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=400&h=225&fit=crop&crop=center',
      rating: 4.3,
      reviewCount: 23456,
      downloads: '8.9M',
      price: 'Freemium',
      tags: ['Music', 'Entertainment', 'Streaming'],
      isNew: false,
      isEditorChoice: false
    },
    {
      id: 8,
      name: 'Slack',
      developer: 'Slack Technologies',
      description: 'A business communication platform featuring persistent chat rooms organized by topic, private groups, and direct messaging.',
      icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center',
      screenshot: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=225&fit=crop&crop=center',
      rating: 4.2,
      reviewCount: 7890,
      downloads: '2.1M',
      price: 'Freemium',
      tags: ['Business', 'Communication', 'Collaboration'],
      isNew: false,
      isEditorChoice: false
    },
    {
      id: 9,
      name: 'Blender',
      developer: 'Blender Foundation',
      description: 'A free and open-source 3D computer graphics software toolset used for creating animated films, visual effects, art, and more.',
      icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center',
      screenshot: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=400&h=225&fit=crop&crop=center',
      rating: 4.6,
      reviewCount: 5678,
      downloads: '1.5M',
      price: 'Free',
      tags: ['3D', 'Animation', 'Creative'],
      isNew: true,
      isEditorChoice: true
    }
  ];

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({});
  };

  const handleLoadMore = () => {
    setLoading(true);
    // Simulate loading more data
    setTimeout(() => {
      setLoading(false);
      setHasMore(false); // For demo purposes
    }, 1500);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    
    if (filters?.priceRange?.min || filters?.priceRange?.max) {
      count += 1;
    }
    
    Object.entries(filters)?.forEach(([key, values]) => {
      if (key === 'priceRange') return;
      if (Array.isArray(values)) {
        count += values?.length;
      }
    });
    
    return count;
  };

  useEffect(() => {
    // Reset filters when category changes
    setFilters({});
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Category Hero */}
        <CategoryHero 
          selectedCategory={selectedCategory}
          categories={categories}
        />
        
        {/* Category Tabs */}
        <CategoryTabs
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          {/* Featured Collections */}
          <FeaturedCollections selectedCategory={selectedCategory} />
          
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-6">
                <FilterSidebar
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  isOpen={isFilterOpen}
                  onToggle={() => setIsFilterOpen(!isFilterOpen)}
                  activeFiltersCount={getActiveFiltersCount()}
                />
                
                <div className="hidden lg:block">
                  <TrendingWidget selectedCategory={selectedCategory} />
                </div>
              </div>
            </div>
            
            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="space-y-6">
                {/* Active Filters */}
                <ActiveFilters
                  filters={filters}
                  onRemoveFilter={handleFilterChange}
                  onClearAll={handleClearFilters}
                />
                
                {/* Software Grid */}
                <SoftwareGrid
                  software={mockSoftware}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  loading={loading}
                  hasMore={hasMore}
                  onLoadMore={handleLoadMore}
                />
              </div>
            </div>
          </div>
          
          {/* Mobile Trending Widget */}
          <div className="lg:hidden mt-8">
            <TrendingWidget selectedCategory={selectedCategory} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default CategoryLandingPages;