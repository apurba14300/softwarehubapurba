import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchBar = ({ onSearch, suggestions = [] }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams?.get('q') || '');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);

  const mockSuggestions = [
    { text: 'video editor', category: 'Multimedia', icon: 'Video' },
    { text: 'code editor', category: 'Development', icon: 'Code2' },
    { text: 'photo editor', category: 'Design', icon: 'Image' },
    { text: 'password manager', category: 'Security', icon: 'Shield' },
    { text: 'file manager', category: 'Utilities', icon: 'Folder' },
    { text: 'music player', category: 'Multimedia', icon: 'Music' }
  ];

  const filteredSuggestions = mockSuggestions?.filter(suggestion =>
    suggestion?.text?.toLowerCase()?.includes(query?.toLowerCase()) && query?.length > 0
  );

  useEffect(() => {
    const queryParam = searchParams?.get('q');
    if (queryParam && queryParam !== query) {
      setQuery(queryParam);
    }
  }, [searchParams]);

  const handleSearch = (searchQuery = query) => {
    if (searchQuery?.trim()) {
      setSearchParams({ q: searchQuery?.trim() });
      onSearch(searchQuery?.trim());
      setShowSuggestions(false);
      setActiveSuggestion(-1);
    }
  };

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    setQuery(value);
    setShowSuggestions(value?.length > 0);
    setActiveSuggestion(-1);
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Enter') {
      e?.preventDefault();
      if (activeSuggestion >= 0 && filteredSuggestions?.[activeSuggestion]) {
        handleSearch(filteredSuggestions?.[activeSuggestion]?.text);
      } else {
        handleSearch();
      }
    } else if (e?.key === 'ArrowDown') {
      e?.preventDefault();
      setActiveSuggestion(prev => 
        prev < filteredSuggestions?.length - 1 ? prev + 1 : prev
      );
    } else if (e?.key === 'ArrowUp') {
      e?.preventDefault();
      setActiveSuggestion(prev => prev > 0 ? prev - 1 : -1);
    } else if (e?.key === 'Escape') {
      setShowSuggestions(false);
      setActiveSuggestion(-1);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion?.text);
    handleSearch(suggestion?.text);
  };

  const handleClearSearch = () => {
    setQuery('');
    setSearchParams({});
    setShowSuggestions(false);
    onSearch('');
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Icon
          name="Search"
          size={20}
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          placeholder="Search for software, apps, or tools..."
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowSuggestions(query?.length > 0)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          className="pl-10 pr-20 py-3 text-base"
        />
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
          {query && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClearSearch}
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
            >
              <Icon name="X" size={16} />
            </Button>
          )}
          <Button
            variant="default"
            size="sm"
            onClick={() => handleSearch()}
            iconName="Search"
            className="px-3"
          >
            Search
          </Button>
        </div>
      </div>
      {/* Search Suggestions */}
      {showSuggestions && filteredSuggestions?.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-floating z-50 max-h-64 overflow-y-auto">
          {filteredSuggestions?.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-muted transition-smooth ${
                index === activeSuggestion ? 'bg-muted' : ''
              }`}
            >
              <Icon
                name={suggestion?.icon}
                size={16}
                className="text-muted-foreground"
              />
              <div className="flex-1">
                <span className="text-foreground">{suggestion?.text}</span>
                <span className="text-xs text-muted-foreground ml-2">
                  in {suggestion?.category}
                </span>
              </div>
              <Icon
                name="ArrowUpRight"
                size={14}
                className="text-muted-foreground"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;