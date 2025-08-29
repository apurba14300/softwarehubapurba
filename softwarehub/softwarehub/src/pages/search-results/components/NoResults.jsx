import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const NoResults = ({ query, onNewSearch }) => {
  const popularSoftware = [
    {
      id: 1,
      name: "Visual Studio Code",
      category: "Development",
      icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=64&h=64&fit=crop&crop=center",
      downloads: "50M+"
    },
    {
      id: 2,
      name: "Adobe Photoshop",
      category: "Design",
      icon: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=64&h=64&fit=crop&crop=center",
      downloads: "25M+"
    },
    {
      id: 3,
      name: "Spotify",
      category: "Music",
      icon: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=64&h=64&fit=crop&crop=center",
      downloads: "100M+"
    },
    {
      id: 4,
      name: "VLC Media Player",
      category: "Multimedia",
      icon: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=64&h=64&fit=crop&crop=center",
      downloads: "75M+"
    }
  ];

  const suggestions = [
    "Check your spelling",
    "Try more general keywords",
    "Use fewer keywords",
    "Try alternative terms or synonyms"
  ];

  const handleSuggestionClick = (suggestion) => {
    onNewSearch(suggestion);
  };

  return (
    <div className="text-center py-12">
      <div className="max-w-md mx-auto">
        {/* No Results Icon */}
        <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
          <Icon name="SearchX" size={48} className="text-muted-foreground" />
        </div>

        {/* No Results Message */}
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          No results found
        </h2>
        <p className="text-muted-foreground mb-6">
          We couldn't find any software matching "{query}". Try adjusting your search or explore our suggestions below.
        </p>

        {/* Search Suggestions */}
        <div className="bg-card border border-border rounded-lg p-4 mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-3">
            Search Suggestions
          </h3>
          <ul className="space-y-2 text-left">
            {suggestions?.map((suggestion, index) => (
              <li key={index} className="flex items-center space-x-2">
                <Icon name="ArrowRight" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Alternative Searches */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Try these instead
          </h3>
          <div className="flex flex-wrap gap-2 justify-center">
            {["video editor", "photo editor", "music player", "code editor", "file manager"]?.map((term, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleSuggestionClick(term)}
                className="text-sm"
              >
                {term}
              </Button>
            ))}
          </div>
        </div>

        {/* Popular Software */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Popular Software
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {popularSoftware?.map((software) => (
              <Link
                key={software?.id}
                to={`/software-detail-page?id=${software?.id}`}
                className="flex items-center space-x-3 p-3 hover:bg-muted rounded-lg transition-smooth group"
              >
                <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden">
                  <Image
                    src={software?.icon}
                    alt={`${software?.name} icon`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-sm font-medium text-foreground group-hover:text-primary">
                    {software?.name}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {software?.category} • {software?.downloads}
                  </p>
                </div>
                <Icon
                  name="ArrowRight"
                  size={16}
                  className="text-muted-foreground group-hover:text-primary"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Browse Categories */}
        <div className="mt-8">
          <Link to="/category-landing-pages">
            <Button variant="outline" iconName="Grid3X3" iconPosition="left">
              Browse All Categories
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NoResults;