import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const StickyDownloadBar = ({ software }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Show sticky bar when user scrolls past the main download section
      setIsVisible(scrollPosition > windowHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownload = () => {
    setIsDownloading(true);
    // Simulate download process
    setTimeout(() => {
      setIsDownloading(false);
      console.log('Download started for:', software?.name);
    }, 2000);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-t border-border shadow-floating lg:hidden">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Download" size={20} className="text-primary" />
            </div>
            <div>
              <h4 className="font-medium text-foreground text-sm">{software?.name}</h4>
              <p className="text-xs text-muted-foreground">Version {software?.version}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="text-right mr-2">
              <div className="flex items-center space-x-1">
                <Icon name="Shield" size={14} className="text-success" />
                <span className="text-xs text-success">Safe</span>
              </div>
              <div className="text-xs text-muted-foreground">
                {(software?.fileSize / (1024 * 1024))?.toFixed(1)} MB
              </div>
            </div>
            <Button
              variant="default"
              size="sm"
              loading={isDownloading}
              iconName="Download"
              iconPosition="left"
              onClick={handleDownload}
            >
              {isDownloading ? 'Downloading...' : 'Download'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickyDownloadBar;