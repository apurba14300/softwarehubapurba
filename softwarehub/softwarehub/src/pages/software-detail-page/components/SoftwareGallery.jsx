import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SoftwareGallery = ({ screenshots, videos }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const allMedia = [...screenshots, ...videos];

  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? allMedia?.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === allMedia?.length - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index) => {
    setSelectedIndex(index);
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  return (
    <div className="space-y-4">
      {/* Main Media Display */}
      <div className="relative bg-muted rounded-lg overflow-hidden aspect-video">
        {allMedia?.[selectedIndex]?.type === 'video' ? (
          <video
            src={allMedia?.[selectedIndex]?.url}
            controls
            className="w-full h-full object-cover"
            poster={allMedia?.[selectedIndex]?.thumbnail}
          >
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="relative w-full h-full">
            <Image
              src={allMedia?.[selectedIndex]?.url}
              alt={`Screenshot ${selectedIndex + 1}`}
              className={`w-full h-full object-cover cursor-zoom-in transition-transform duration-300 ${
                isZoomed ? 'scale-150' : 'scale-100'
              }`}
              onClick={toggleZoom}
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 bg-black/50 text-white hover:bg-black/70"
              onClick={toggleZoom}
            >
              <Icon name={isZoomed ? "ZoomOut" : "ZoomIn"} size={16} />
            </Button>
          </div>
        )}

        {/* Navigation Arrows */}
        {allMedia?.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 w-10 h-10"
              onClick={handlePrevious}
            >
              <Icon name="ChevronLeft" size={20} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 w-10 h-10"
              onClick={handleNext}
            >
              <Icon name="ChevronRight" size={20} />
            </Button>
          </>
        )}

        {/* Media Counter */}
        <div className="absolute bottom-2 left-2 bg-black/50 text-white px-2 py-1 rounded text-sm">
          {selectedIndex + 1} / {allMedia?.length}
        </div>
      </div>
      {/* Thumbnail Strip */}
      {allMedia?.length > 1 && (
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {allMedia?.map((media, index) => (
            <button
              key={index}
              onClick={() => handleThumbnailClick(index)}
              className={`flex-shrink-0 relative w-20 h-12 rounded border-2 overflow-hidden transition-all ${
                selectedIndex === index
                  ? 'border-primary ring-2 ring-primary/20' :'border-border hover:border-primary/50'
              }`}
            >
              <Image
                src={media?.type === 'video' ? media?.thumbnail : media?.url}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
              {media?.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Icon name="Play" size={12} color="white" />
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SoftwareGallery;