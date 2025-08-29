import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import SearchBar from './components/SearchBar';
import SearchFilters from './components/SearchFilters';
import ViewToggle from './components/ViewToggle';
import SoftwareCard from './components/SoftwareCard';
import SearchSuggestions from './components/SearchSuggestions';
import NoResults from './components/NoResults';

import Button from '../../components/ui/Button';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams?.get('q') || '');
  const [viewMode, setViewMode] = useState('grid');
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    platform: 'all',
    category: 'all',
    sortBy: 'relevance',
    minRating: [],
    freeOnly: false,
    openSource: false
  });
  const [loading, setLoading] = useState(false);

  // Mock search results data
  const mockResults = [
    {
      id: 1,
      name: "Adobe Premiere Pro",
      developer: "Adobe Inc.",
      category: "Video Editing",
      rating: 4.5,
      reviewCount: 12500,
      downloads: 5000000,
      price: 20.99,
      screenshot: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
      icon: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=64&h=64&fit=crop&crop=center",
      description: "Professional video editing software with advanced features for creating stunning videos and films.",
      platforms: ["Windows", "macOS"],
      size: "2.1 GB",
      version: "2024.1",
      isVerified: true,
      isFeatured: true
    },
    {
      id: 2,
      name: "DaVinci Resolve",
      developer: "Blackmagic Design",
      category: "Video Editing",
      rating: 4.7,
      reviewCount: 8900,
      downloads: 3200000,
      price: 0,
      screenshot: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
      icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=64&h=64&fit=crop&crop=center",
      description: "Professional video editing, color correction, visual effects and audio post-production in one tool.",
      platforms: ["Windows", "macOS", "Linux"],
      size: "3.5 GB",
      version: "18.6",
      isVerified: true,
      isFeatured: false
    },
    {
      id: 3,
      name: "OpenShot",
      developer: "OpenShot Studios",
      category: "Video Editing",
      rating: 4.2,
      reviewCount: 5600,
      downloads: 1800000,
      price: 0,
      screenshot: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
      icon: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=64&h=64&fit=crop&crop=center",
      description: "Free, open-source video editor with powerful features and an easy-to-use interface.",
      platforms: ["Windows", "macOS", "Linux"],
      size: "180 MB",
      version: "3.1.1",
      isVerified: false,
      isFeatured: false
    },
    {
      id: 4,
      name: "Filmora",
      developer: "Wondershare",
      category: "Video Editing",
      rating: 4.3,
      reviewCount: 15200,
      downloads: 8500000,
      price: 39.99,
      screenshot: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
      icon: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=64&h=64&fit=crop&crop=center",
      description: "User-friendly video editing software with creative effects and easy sharing options.",
      platforms: ["Windows", "macOS"],
      size: "1.2 GB",
      version: "13.0",
      isVerified: true,
      isFeatured: false
    },
    {
      id: 5,
      name: "Shotcut",
      developer: "Meltytech",
      category: "Video Editing",
      rating: 4.1,
      reviewCount: 3400,
      downloads: 950000,
      price: 0,
      screenshot: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
      icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=64&h=64&fit=crop&crop=center",
      description: "Free, cross-platform video editor with support for hundreds of audio and video formats.",
      platforms: ["Windows", "macOS", "Linux"],
      size: "150 MB",
      version: "23.12",
      isVerified: false,
      isFeatured: false
    },
    {
      id: 6,
      name: "Final Cut Pro",
      developer: "Apple Inc.",
      category: "Video Editing",
      rating: 4.6,
      reviewCount: 7800,
      downloads: 2100000,
      price: 299.99,
      screenshot: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
      icon: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=64&h=64&fit=crop&crop=center",
      description: "Professional video editing application designed for Mac users with advanced features.",
      platforms: ["macOS"],
      size: "2.8 GB",
      version: "10.7",
      isVerified: true,
      isFeatured: true
    }
  ];

  const [searchResults, setSearchResults] = useState(mockResults);
  const [filteredResults, setFilteredResults] = useState(mockResults);

  useEffect(() => {
    const queryParam = searchParams?.get('q');
    if (queryParam) {
      setQuery(queryParam);
      performSearch(queryParam);
    }
  }, [searchParams]);

  useEffect(() => {
    applyFilters();
  }, [filters, searchResults]);

  const performSearch = (searchQuery) => {
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      if (!searchQuery?.trim()) {
        setSearchResults([]);
        setFilteredResults([]);
      } else {
        // Filter results based on search query
        let results = mockResults?.filter(software =>
          software?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
          software?.developer?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
          software?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
          software?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        );
        setSearchResults(results);
      }
      setLoading(false);
    }, 500);
  };

  const applyFilters = () => {
    let results = [...searchResults];

    // Platform filter
    if (filters?.platform !== 'all') {
      results = results?.filter(software =>
        software?.platforms?.some(platform =>
          platform?.toLowerCase() === filters?.platform?.toLowerCase()
        )
      );
    }

    // Category filter
    if (filters?.category !== 'all') {
      results = results?.filter(software =>
        software?.category?.toLowerCase()?.includes(filters?.category?.toLowerCase())
      );
    }

    // Rating filter
    if (filters?.minRating?.length > 0) {
      const minRating = Math.min(...filters?.minRating);
      results = results?.filter(software => software?.rating >= minRating);
    }

    // Free only filter
    if (filters?.freeOnly) {
      results = results?.filter(software => software?.price === 0);
    }

    // Open source filter (simplified - checking if price is 0 and certain developers)
    if (filters?.openSource) {
      results = results?.filter(software =>
        software?.price === 0 && 
        ['OpenShot Studios', 'Meltytech']?.includes(software?.developer)
      );
    }

    // Sort results
    switch (filters?.sortBy) {
      case 'popularity':
        results?.sort((a, b) => b?.downloads - a?.downloads);
        break;
      case 'rating':
        results?.sort((a, b) => b?.rating - a?.rating);
        break;
      case 'recent':
        results?.sort((a, b) => b?.id - a?.id); // Assuming higher ID means more recent
        break;
      case 'downloads':
        results?.sort((a, b) => b?.downloads - a?.downloads);
        break;
      default: // relevance
        // Keep original order for relevance
        break;
    }

    setFilteredResults(results);
  };

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery);
    performSearch(searchQuery);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleNewSearch = (newQuery) => {
    setQuery(newQuery);
    window.history?.pushState({}, '', `/search-results?q=${encodeURIComponent(newQuery)}`);
    performSearch(newQuery);
  };

  const hasResults = filteredResults?.length > 0;
  const showSuggestions = !query?.trim() || (!hasResults && !loading);

  return (
    <>
      <Helmet>
        <title>{query ? `"${query}" - Search Results | SoftwareHub` : 'Search Results | SoftwareHub'}</title>
        <meta name="description" content={`Find the best software for "${query}". Browse through thousands of applications with user reviews, ratings, and secure downloads.`} />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-20 pb-12">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            {/* Search Header */}
            <div className="mb-8">
              <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  {query ? `Search Results for "${query}"` : 'Search Software'}
                </h1>
                <p className="text-muted-foreground">
                  Discover the perfect software for your needs
                </p>
              </div>
              
              <SearchBar onSearch={handleSearch} />
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-muted-foreground">Searching...</span>
                </div>
              </div>
            ) : showSuggestions ? (
              <SearchSuggestions query={query} />
            ) : !hasResults ? (
              <NoResults query={query} onNewSearch={handleNewSearch} />
            ) : (
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Filters Sidebar */}
                <div className="lg:w-80 flex-shrink-0">
                  <SearchFilters
                    filters={filters}
                    onFiltersChange={handleFiltersChange}
                    isOpen={isFiltersOpen}
                    onToggle={() => setIsFiltersOpen(!isFiltersOpen)}
                  />
                </div>

                {/* Results Content */}
                <div className="flex-1">
                  <ViewToggle
                    viewMode={viewMode}
                    onViewModeChange={setViewMode}
                    resultsCount={filteredResults?.length}
                  />

                  {/* Results Grid/List */}
                  <div className={`${
                    viewMode === 'grid' ?'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' :'space-y-4'
                  }`}>
                    {filteredResults?.map((software) => (
                      <SoftwareCard
                        key={software?.id}
                        software={software}
                        viewMode={viewMode}
                      />
                    ))}
                  </div>

                  {/* Load More */}
                  {filteredResults?.length > 0 && (
                    <div className="text-center mt-12">
                      <Button
                        variant="outline"
                        size="lg"
                        iconName="ChevronDown"
                        iconPosition="right"
                      >
                        Load More Results
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default SearchResults;