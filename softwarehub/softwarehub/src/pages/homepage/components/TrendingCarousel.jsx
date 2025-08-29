import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TrendingCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const trendingSoftware = [
    {
      id: 1,
      name: 'Adobe Photoshop 2024',
      category: 'Creative',
      rating: 4.8,
      downloads: '2.3M',
      size: '2.1 GB',
      platform: 'Windows, Mac',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      description: 'Professional image editing and graphic design software',
      price: 'Premium',
      badge: 'Editor\'s Choice',
      trending: true
    },
    {
      id: 2,
      name: 'Visual Studio Code',
      category: 'Development',
      rating: 4.9,
      downloads: '5.1M',
      size: '85 MB',
      platform: 'Windows, Mac, Linux',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop',
      description: 'Lightweight but powerful source code editor',
      price: 'Free',
      badge: 'Most Popular',
      trending: true
    },
    {
      id: 3,
      name: 'Slack Desktop',
      category: 'Productivity',
      rating: 4.6,
      downloads: '1.8M',
      size: '150 MB',
      platform: 'Windows, Mac, Linux',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      description: 'Team collaboration and communication platform',
      price: 'Freemium',
      badge: 'Rising Star',
      trending: true
    },
    {
      id: 4,
      name: 'Discord',
      category: 'Communication',
      rating: 4.7,
      downloads: '3.2M',
      size: '120 MB',
      platform: 'Windows, Mac, Linux',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      description: 'Voice, video and text communication service',
      price: 'Free',
      badge: 'Community Favorite',
      trending: true
    },
    {
      id: 5,
      name: 'Figma Desktop',
      category: 'Design',
      rating: 4.8,
      downloads: '1.5M',
      size: '95 MB',
      platform: 'Windows, Mac',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      description: 'Collaborative interface design tool',
      price: 'Freemium',
      badge: 'New Release',
      trending: true
    },
    {
      id: 6,
      name: 'OBS Studio',
      category: 'Media',
      rating: 4.5,
      downloads: '2.8M',
      size: '280 MB',
      platform: 'Windows, Mac, Linux',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      description: 'Free and open source streaming and recording software',
      price: 'Free',
      badge: 'Open Source',
      trending: true
    }
  ];

  const itemsPerSlide = {
    mobile: 1,
    tablet: 2,
    desktop: 3
  };

  const totalSlides = Math.ceil(trendingSoftware?.length / itemsPerSlide?.desktop);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setIsAutoPlaying(false);
  };

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'Editor\'s Choice': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Most Popular': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Rising Star': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Community Favorite': return 'bg-green-100 text-green-700 border-green-200';
      case 'New Release': return 'bg-pink-100 text-pink-700 border-pink-200';
      case 'Open Source': return 'bg-gray-100 text-gray-700 border-gray-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)]?.map((_, i) => (
          <Icon
            key={i}
            name={i < fullStars ? "Star" : (i === fullStars && hasHalfStar ? "Star" : "Star")}
            size={14}
            className={i < fullStars ? "text-yellow-400 fill-current" : 
                      (i === fullStars && hasHalfStar ? "text-yellow-400 fill-current" : "text-gray-300")}
          />
        ))}
        <span className="text-sm text-muted-foreground ml-1">({rating})</span>
      </div>
    );
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Trending Now</h2>
            <p className="text-muted-foreground">Most downloaded software this week</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="w-10 h-10"
            >
              <Icon name="ChevronLeft" size={20} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="w-10 h-10"
            >
              <Icon name="ChevronRight" size={20} />
            </Button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {Array.from({ length: totalSlides })?.map((_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {trendingSoftware?.slice(slideIndex * itemsPerSlide?.desktop, (slideIndex + 1) * itemsPerSlide?.desktop)?.map((software) => (
                      <div key={software?.id} className="group bg-card rounded-xl shadow-soft hover:shadow-elevated transition-all duration-300 border border-border overflow-hidden">
                        {/* Image Container */}
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={software?.image}
                            alt={software?.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          
                          {/* Badge */}
                          <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium border ${getBadgeColor(software?.badge)}`}>
                            {software?.badge}
                          </div>
                          
                          {/* Trending Indicator */}
                          {software?.trending && (
                            <div className="absolute top-3 right-3 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                              <Icon name="TrendingUp" size={16} className="text-white" />
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-semibold text-foreground text-lg mb-1 group-hover:text-primary transition-colors">
                                {software?.name}
                              </h3>
                              <p className="text-sm text-muted-foreground">{software?.category}</p>
                            </div>
                            <div className={`px-2 py-1 rounded text-xs font-medium ${
                              software?.price === 'Free' ? 'bg-green-100 text-green-700' :
                              software?.price === 'Premium'? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                            }`}>
                              {software?.price}
                            </div>
                          </div>

                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                            {software?.description}
                          </p>

                          {/* Rating */}
                          <div className="mb-4">
                            {renderStars(software?.rating)}
                          </div>

                          {/* Stats */}
                          <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                            <div className="flex items-center space-x-1">
                              <Icon name="Download" size={14} />
                              <span>{software?.downloads}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Icon name="HardDrive" size={14} />
                              <span>{software?.size}</span>
                            </div>
                          </div>

                          <div className="text-xs text-muted-foreground mb-4">
                            <Icon name="Monitor" size={12} className="inline mr-1" />
                            {software?.platform}
                          </div>

                          {/* Actions */}
                          <div className="flex space-x-2">
                            <Button
                              variant="default"
                              size="sm"
                              fullWidth
                              iconName="Download"
                              iconPosition="left"
                              className="flex-1"
                            >
                              Download
                            </Button>
                            <Link to={`/software-detail-page?software=${encodeURIComponent(software?.name)}`}>
                              <Button
                                variant="outline"
                                size="sm"
                                iconName="Eye"
                              >
                                View
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center space-x-2 mt-8">
          {Array.from({ length: totalSlides })?.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentSlide(index);
                setIsAutoPlaying(false);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-primary' : 'bg-border hover:bg-muted-foreground'
              }`}
            />
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-8">
          <Link to="/search-results?trending=true">
            <Button variant="outline" iconName="ArrowRight" iconPosition="right">
              View All Trending Software
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TrendingCarousel;