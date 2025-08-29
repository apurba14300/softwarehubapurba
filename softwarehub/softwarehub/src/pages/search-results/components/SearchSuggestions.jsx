import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const SearchSuggestions = ({ query }) => {
  const relatedSearches = [
    "video editing software",
    "free video editor",
    "professional video editor",
    "video editor for beginners",
    "open source video editor",
    "video editor with effects"
  ];

  const trendingSearches = [
    { text: "AI writing assistant", trend: "up", icon: "TrendingUp" },
    { text: "password manager", trend: "stable", icon: "Minus" },
    { text: "screen recorder", trend: "up", icon: "TrendingUp" },
    { text: "photo editor", trend: "down", icon: "TrendingDown" },
    { text: "code editor", trend: "up", icon: "TrendingUp" }
  ];

  const popularCategories = [
    { name: "Productivity", icon: "Briefcase", count: "2.3K" },
    { name: "Development", icon: "Code2", count: "1.8K" },
    { name: "Design", icon: "Palette", count: "1.5K" },
    { name: "Multimedia", icon: "Play", count: "1.2K" },
    { name: "Games", icon: "Gamepad2", count: "980" },
    { name: "Utilities", icon: "Settings", count: "850" }
  ];

  return (
    <div className="space-y-6">
      {/* Related Searches */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-3">
          Related to "{query}"
        </h3>
        <div className="flex flex-wrap gap-2">
          {relatedSearches?.map((search, index) => (
            <Link
              key={index}
              to={`/search-results?q=${encodeURIComponent(search)}`}
              className="px-3 py-2 bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground rounded-lg text-sm transition-smooth"
            >
              {search}
            </Link>
          ))}
        </div>
      </div>
      {/* Trending Searches */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-3">
          Trending Searches
        </h3>
        <div className="space-y-2">
          {trendingSearches?.map((search, index) => (
            <Link
              key={index}
              to={`/search-results?q=${encodeURIComponent(search?.text)}`}
              className="flex items-center justify-between p-2 hover:bg-muted rounded-lg transition-smooth group"
            >
              <span className="text-sm text-foreground group-hover:text-primary">
                {search?.text}
              </span>
              <Icon
                name={search?.icon}
                size={16}
                className={`${
                  search?.trend === 'up' ?'text-success'
                    : search?.trend === 'down' ?'text-error' :'text-muted-foreground'
                }`}
              />
            </Link>
          ))}
        </div>
      </div>
      {/* Popular Categories */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-3">
          Popular Categories
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {popularCategories?.map((category, index) => (
            <Link
              key={index}
              to={`/category-landing-pages?category=${category?.name?.toLowerCase()}`}
              className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-smooth group"
            >
              <div className="flex items-center space-x-3">
                <Icon
                  name={category?.icon}
                  size={18}
                  className="text-muted-foreground group-hover:text-primary"
                />
                <span className="text-sm text-foreground group-hover:text-primary">
                  {category?.name}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">
                {category?.count} apps
              </span>
            </Link>
          ))}
        </div>
      </div>
      {/* Search Tips */}
      <div className="bg-muted/50 border border-border rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-3">
          Search Tips
        </h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-start space-x-2">
            <Icon name="Lightbulb" size={16} className="mt-0.5 flex-shrink-0" />
            <span>Use specific keywords like "photo editor" instead of just "editor"</span>
          </div>
          <div className="flex items-start space-x-2">
            <Icon name="Lightbulb" size={16} className="mt-0.5 flex-shrink-0" />
            <span>Try alternative terms: "image editor", "picture editor", "graphics software"</span>
          </div>
          <div className="flex items-start space-x-2">
            <Icon name="Lightbulb" size={16} className="mt-0.5 flex-shrink-0" />
            <span>Filter by platform or category to narrow down results</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchSuggestions;