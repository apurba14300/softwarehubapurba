import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';


const FeaturedCollections = ({ selectedCategory }) => {
  const collections = {
    'windows-software': [
      {
        id: 1,
        title: 'Productivity Powerhouses',
        description: 'Essential tools to supercharge your workflow and boost productivity',
        icon: 'Zap',
        gradient: 'from-blue-500 to-purple-600',
        softwareCount: 12,
        featured: [
          { name: 'Microsoft Office 365', icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center' },
          { name: 'Adobe Creative Suite', icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center' },
          { name: 'Slack', icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center' }
        ]
      },
      {
        id: 2,
        title: 'Creative Professional Suite',
        description: 'Professional-grade tools for designers, artists, and content creators',
        icon: 'Palette',
        gradient: 'from-pink-500 to-orange-500',
        softwareCount: 8,
        featured: [
          { name: 'Photoshop', icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center' },
          { name: 'Figma', icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center' },
          { name: 'Blender', icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center' }
        ]
      }
    ],
    'mac-software': [
      {
        id: 3,
        title: 'Mac Productivity Essentials',
        description: 'Native Mac apps that integrate seamlessly with macOS',
        icon: 'Command',
        gradient: 'from-gray-600 to-gray-800',
        softwareCount: 10,
        featured: [
          { name: 'Final Cut Pro', icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center' },
          { name: 'Logic Pro', icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center' },
          { name: 'Xcode', icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center' }
        ]
      },
      {
        id: 4,
        title: 'Creative Mac Tools',
        description: 'Professional creative applications optimized for Mac',
        icon: 'Paintbrush',
        gradient: 'from-purple-500 to-pink-500',
        softwareCount: 7,
        featured: [
          { name: 'Sketch', icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center' },
          { name: 'Affinity Designer', icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center' },
          { name: 'Cinema 4D', icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center' }
        ]
      }
    ],
    'android-apps': [
      {
        id: 5,
        title: 'Mobile Productivity Suite',
        description: 'Get things done on the go with these powerful mobile apps',
        icon: 'Smartphone',
        gradient: 'from-green-500 to-teal-500',
        softwareCount: 15,
        featured: [
          { name: 'Google Workspace', icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center' },
          { name: 'Microsoft 365', icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center' },
          { name: 'Notion', icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center' }
        ]
      },
      {
        id: 6,
        title: 'Entertainment & Media',
        description: 'Stream, create, and enjoy multimedia content on your device',
        icon: 'Play',
        gradient: 'from-red-500 to-pink-500',
        softwareCount: 12,
        featured: [
          { name: 'Netflix', icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center' },
          { name: 'Spotify', icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center' },
          { name: 'Adobe Premiere Rush', icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center' }
        ]
      }
    ],
    'utilities': [
      {
        id: 7,
        title: 'System Optimization Tools',
        description: 'Keep your system running smoothly with these essential utilities',
        icon: 'Settings',
        gradient: 'from-indigo-500 to-blue-500',
        softwareCount: 9,
        featured: [
          { name: 'CCleaner', icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center' },
          { name: 'Malwarebytes', icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center' },
          { name: 'WinRAR', icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center' }
        ]
      },
      {
        id: 8,
        title: 'Security & Privacy',
        description: 'Protect your data and privacy with trusted security tools',
        icon: 'Shield',
        gradient: 'from-emerald-500 to-green-600',
        softwareCount: 6,
        featured: [
          { name: 'Norton Antivirus', icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center' },
          { name: 'ExpressVPN', icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center' },
          { name: '1Password', icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&crop=center' }
        ]
      }
    ]
  };

  const categoryCollections = collections?.[selectedCategory] || [];

  if (categoryCollections?.length === 0) return null;

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Featured Collections</h2>
          <p className="text-muted-foreground mt-1">
            Curated software bundles for specific needs
          </p>
        </div>
        <Button variant="outline" iconName="ArrowRight" iconPosition="right">
          View All Collections
        </Button>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {categoryCollections?.map((collection) => (
          <div
            key={collection?.id}
            className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-elevated transition-smooth cursor-pointer"
          >
            <div className={`h-32 bg-gradient-to-br ${collection?.gradient} relative overflow-hidden`}>
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute top-4 left-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Icon name={collection?.icon} size={24} color="white" />
                </div>
              </div>
              <div className="absolute bottom-4 right-4 text-white/80 text-sm">
                {collection?.softwareCount} apps
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-smooth">
                {collection?.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {collection?.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {collection?.featured?.map((app, index) => (
                    <div
                      key={index}
                      className="w-8 h-8 rounded-lg border-2 border-background overflow-hidden"
                    >
                      <Image
                        src={app?.icon}
                        alt={app?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-lg border-2 border-background bg-muted flex items-center justify-center">
                    <span className="text-xs text-muted-foreground font-medium">
                      +{collection?.softwareCount - 3}
                    </span>
                  </div>
                </div>
                
                <Button variant="ghost" size="sm" iconName="ArrowRight">
                  Explore
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedCollections;