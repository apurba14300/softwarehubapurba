import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CategoryHero = ({ selectedCategory, categories }) => {
  const category = categories?.find(cat => cat?.id === selectedCategory);
  
  if (!category) return null;

  return (
    <div className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-background overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="relative max-w-7xl mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                <Icon name={category?.icon} size={24} color="white" />
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
                  {category?.name}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {category?.softwareCount?.toLocaleString()} software available
                </p>
              </div>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              {category?.description}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {category?.popularTags?.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-video rounded-xl overflow-hidden shadow-elevated">
              <Image
                src={category?.heroImage}
                alt={`${category?.name} category showcase`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-success to-trust rounded-xl flex items-center justify-center shadow-floating">
              <Icon name="Download" size={32} color="white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryHero;