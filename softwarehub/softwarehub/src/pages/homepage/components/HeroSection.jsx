import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [currentBg, setCurrentBg] = useState(0);

  const backgroundCategories = [
    { name: 'Productivity', icon: 'Briefcase', color: 'from-blue-500/20 to-purple-500/20' },
    { name: 'Creative', icon: 'Palette', color: 'from-purple-500/20 to-pink-500/20' },
    { name: 'Development', icon: 'Code2', color: 'from-green-500/20 to-blue-500/20' },
    { name: 'Gaming', icon: 'Gamepad2', color: 'from-orange-500/20 to-red-500/20' }
  ];

  const searchSuggestions = [
    { name: 'Adobe Photoshop', category: 'Creative', downloads: '2.3M' },
    { name: 'Visual Studio Code', category: 'Development', downloads: '5.1M' },
    { name: 'Slack', category: 'Productivity', downloads: '1.8M' },
    { name: 'Discord', category: 'Communication', downloads: '3.2M' },
    { name: 'Figma', category: 'Design', downloads: '1.5M' }
  ];

  const trustMetrics = [
    { label: 'Total Downloads', value: '50M+', icon: 'Download' },
    { label: 'Verified Software', value: '15K+', icon: 'Shield' },
    { label: 'Active Users', value: '2.1M', icon: 'Users' },
    { label: 'Security Scans', value: '100%', icon: 'CheckCircle' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgroundCategories?.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      window.location.href = `/search-results?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const filteredSuggestions = searchSuggestions?.filter(item =>
    item?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {backgroundCategories?.map((category, index) => (
          <div
            key={category?.name}
            className={`absolute inset-0 bg-gradient-to-br ${category?.color} transition-opacity duration-1000 ${
              index === currentBg ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        
        {/* Floating Icons */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(12)]?.map((_, i) => (
            <div
              key={i}
              className={`absolute animate-pulse opacity-10 ${
                i % 4 === 0 ? 'top-1/4 left-1/4' :
                i % 4 === 1 ? 'top-1/3 right-1/4' :
                i % 4 === 2 ? 'bottom-1/4 left-1/3': 'bottom-1/3 right-1/3'
              }`}
              style={{
                animationDelay: `${i * 0.5}s`,
                transform: `translate(${(i * 50) % 200}px, ${(i * 30) % 150}px)`
              }}
            >
              <Icon 
                name={backgroundCategories?.[i % backgroundCategories?.length]?.icon} 
                size={24 + (i % 3) * 8} 
                className="text-primary"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
        {/* Main Headline */}
        <div className="mb-8">
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
            Discover software that
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              {' '}transforms{' '}
            </span>
            your digital life
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
            Trusted by millions for safe, reliable downloads. Find the perfect software for every need with our curated collection and intelligent recommendations.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12 max-w-2xl mx-auto relative">
          <form onSubmit={handleSearchSubmit} className="relative">
            <div className="relative">
              <Icon 
                name="Search" 
                size={20} 
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground z-10" 
              />
              <Input
                type="search"
                placeholder="Search for software, apps, or tools..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e?.target?.value);
                  setShowSuggestions(e?.target?.value?.length > 0);
                }}
                onFocus={() => setShowSuggestions(searchQuery?.length > 0)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="pl-12 pr-20 py-4 text-lg bg-white/90 backdrop-blur-sm border-2 border-white/50 focus:border-primary/50 focus:bg-white shadow-elevated rounded-2xl"
              />
              <Button
                type="submit"
                variant="default"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 rounded-xl"
                iconName="Search"
                iconPosition="left"
              >
                Search
              </Button>
            </div>

            {/* Search Suggestions */}
            {showSuggestions && filteredSuggestions?.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-floating border border-border z-20 max-h-80 overflow-y-auto">
                {filteredSuggestions?.map((suggestion, index) => (
                  <Link
                    key={index}
                    to={`/software-detail-page?software=${encodeURIComponent(suggestion?.name)}`}
                    className="flex items-center justify-between p-4 hover:bg-muted transition-smooth border-b border-border last:border-b-0"
                  >
                    <div className="flex items-center space-x-3">
                      <Icon name="Search" size={16} className="text-muted-foreground" />
                      <div>
                        <div className="font-medium text-foreground">{suggestion?.name}</div>
                        <div className="text-sm text-muted-foreground">{suggestion?.category}</div>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {suggestion?.downloads} downloads
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </form>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {['Productivity', 'Creative', 'Development', 'Gaming', 'Utilities']?.map((category) => (
              <Link
                key={category}
                to={`/category-landing-pages?category=${category?.toLowerCase()}`}
                className="px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white transition-smooth border border-white/50"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>

        {/* Trust Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {trustMetrics?.map((metric, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-soft border border-white/50">
              <div className="flex items-center justify-center mb-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon name={metric?.icon} size={24} className="text-primary" />
                </div>
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">{metric?.value}</div>
              <div className="text-sm text-muted-foreground">{metric?.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;