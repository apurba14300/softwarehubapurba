import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CategoryGrid = () => {
  const categories = [
    {
      id: 'windows',
      name: 'Windows Software',
      description: 'Desktop applications for Windows PC',
      icon: 'Monitor',
      count: '8,500+',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
      image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop',
      popular: ['Visual Studio Code', 'Adobe Photoshop', 'Chrome', 'Spotify']
    },
    {
      id: 'mac',
      name: 'Mac Software',
      description: 'Native applications for macOS',
      icon: 'Laptop',
      count: '6,200+',
      color: 'from-gray-500 to-gray-600',
      bgColor: 'bg-gray-50',
      textColor: 'text-gray-700',
      image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop',
      popular: ['Final Cut Pro', 'Logic Pro', 'Sketch', 'CleanMyMac']
    },
    {
      id: 'android',
      name: 'Android Apps',
      description: 'Mobile applications for Android devices',
      icon: 'Smartphone',
      count: '12,000+',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop',
      popular: ['WhatsApp', 'Instagram', 'TikTok', 'Spotify']
    },
    {
      id: 'utilities',
      name: 'Utilities & Tools',
      description: 'System utilities and productivity tools',
      icon: 'Settings',
      count: '4,800+',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
      image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=400&h=300&fit=crop',
      popular: ['WinRAR', 'CCleaner', '7-Zip', 'Malwarebytes']
    },
    {
      id: 'creative',
      name: 'Creative Suite',
      description: 'Design, photo, and video editing software',
      icon: 'Palette',
      count: '3,500+',
      color: 'from-pink-500 to-pink-600',
      bgColor: 'bg-pink-50',
      textColor: 'text-pink-700',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
      popular: ['Adobe Creative Cloud', 'Canva', 'Figma', 'Blender']
    },
    {
      id: 'gaming',
      name: 'Gaming',
      description: 'Games and gaming-related software',
      icon: 'Gamepad2',
      count: '2,900+',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop',
      popular: ['Steam', 'Discord', 'OBS Studio', 'Twitch']
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Browse by Category
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover software organized by platform and purpose. Find exactly what you need with our curated categories.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {categories?.map((category) => (
            <Link
              key={category?.id}
              to={`/category-landing-pages?category=${category?.id}`}
              className="group block"
            >
              <div className="bg-card rounded-xl shadow-soft hover:shadow-elevated transition-all duration-300 border border-border overflow-hidden h-full">
                {/* Image Header */}
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={category?.image}
                    alt={category?.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category?.color} opacity-80`} />
                  
                  {/* Icon and Count */}
                  <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                      <Icon name={category?.icon} size={24} className="text-white" />
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-white text-sm font-medium">{category?.count}</span>
                    </div>
                  </div>

                  {/* Category Name */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {category?.name}
                    </h3>
                    <p className="text-white/90 text-sm">
                      {category?.description}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Popular Software */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-muted-foreground mb-3">
                      Popular in this category:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {category?.popular?.slice(0, 3)?.map((software, index) => (
                        <span
                          key={index}
                          className={`px-2 py-1 ${category?.bgColor} ${category?.textColor} rounded-full text-xs font-medium`}
                        >
                          {software}
                        </span>
                      ))}
                      {category?.popular?.length > 3 && (
                        <span className="px-2 py-1 bg-muted text-muted-foreground rounded-full text-xs font-medium">
                          +{category?.popular?.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Browse Button */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Browse all software
                    </span>
                    <Icon 
                      name="ArrowRight" 
                      size={16} 
                      className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" 
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="bg-card rounded-xl shadow-soft border border-border p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-primary mb-1">50M+</div>
              <div className="text-sm text-muted-foreground">Total Downloads</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-success mb-1">15K+</div>
              <div className="text-sm text-muted-foreground">Software Titles</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent mb-1">2.1M</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-warning mb-1">100%</div>
              <div className="text-sm text-muted-foreground">Malware Free</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;