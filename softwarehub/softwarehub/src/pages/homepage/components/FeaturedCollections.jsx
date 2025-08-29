import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedCollections = () => {
  const collections = [
    {
      id: 1,
      title: 'Creative Professional Toolkit',
      description: 'Essential software for designers, photographers, and content creators',
      icon: 'Palette',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50',
      textColor: 'text-purple-700',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
      softwareCount: 12,
      totalDownloads: '2.3M',
      curator: 'Design Team',
      software: [
        { name: 'Adobe Photoshop', icon: 'Image', downloads: '2.3M' },
        { name: 'Figma', icon: 'Layers', downloads: '1.5M' },
        { name: 'Sketch', icon: 'PenTool', downloads: '890K' },
        { name: 'Canva', icon: 'Palette', downloads: '1.2M' }
      ],
      tags: ['Design', 'Photography', 'UI/UX', 'Creative']
    },
    {
      id: 2,
      title: 'Remote Work Essentials',
      description: 'Everything you need to work effectively from anywhere',
      icon: 'Home',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-50',
      textColor: 'text-blue-700',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop',
      softwareCount: 15,
      totalDownloads: '4.1M',
      curator: 'Productivity Experts',
      software: [
        { name: 'Zoom', icon: 'Video', downloads: '3.2M' },
        { name: 'Slack', icon: 'MessageSquare', downloads: '1.8M' },
        { name: 'Notion', icon: 'FileText', downloads: '1.2M' },
        { name: 'Trello', icon: 'Kanban', downloads: '950K' }
      ],
      tags: ['Productivity', 'Communication', 'Collaboration', 'Remote']
    },
    {
      id: 3,
      title: 'Developer Power Pack',
      description: 'Must-have tools for modern software development',
      icon: 'Code2',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50',
      textColor: 'text-green-700',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop',
      softwareCount: 18,
      totalDownloads: '6.8M',
      curator: 'Dev Community',
      software: [
        { name: 'Visual Studio Code', icon: 'Code', downloads: '5.1M' },
        { name: 'Git', icon: 'GitBranch', downloads: '3.2M' },
        { name: 'Docker', icon: 'Container', downloads: '2.1M' },
        { name: 'Postman', icon: 'Send', downloads: '1.8M' }
      ],
      tags: ['Development', 'Coding', 'DevOps', 'Tools']
    },
    {
      id: 4,
      title: 'Student Study Suite',
      description: 'Academic tools to boost your learning and productivity',
      icon: 'GraduationCap',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-gradient-to-br from-orange-50 to-red-50',
      textColor: 'text-orange-700',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop',
      softwareCount: 10,
      totalDownloads: '1.9M',
      curator: 'Education Team',
      software: [
        { name: 'Notion', icon: 'FileText', downloads: '1.2M' },
        { name: 'Anki', icon: 'Brain', downloads: '650K' },
        { name: 'Zotero', icon: 'BookOpen', downloads: '420K' },
        { name: 'Forest', icon: 'Tree', downloads: '380K' }
      ],
      tags: ['Education', 'Study', 'Research', 'Productivity']
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Featured Collections
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Curated software bundles for specific workflows and use cases. Save time with our expertly assembled collections.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {collections?.map((collection) => (
            <div key={collection?.id} className="group bg-card rounded-2xl shadow-soft hover:shadow-elevated transition-all duration-300 border border-border overflow-hidden">
              {/* Header Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={collection?.image}
                  alt={collection?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${collection?.color} opacity-80`} />
                
                {/* Collection Icon */}
                <div className="absolute top-6 left-6">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Icon name={collection?.icon} size={32} className="text-white" />
                  </div>
                </div>

                {/* Stats */}
                <div className="absolute top-6 right-6 text-right">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 mb-2">
                    <div className="text-white font-semibold">{collection?.softwareCount}</div>
                    <div className="text-white/80 text-xs">Software</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                    <div className="text-white font-semibold">{collection?.totalDownloads}</div>
                    <div className="text-white/80 text-xs">Downloads</div>
                  </div>
                </div>

                {/* Title */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {collection?.title}
                  </h3>
                  <p className="text-white/90 text-sm">
                    {collection?.description}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Curator Info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="User" size={16} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Curated by {collection?.curator}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Download" size={16} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {collection?.totalDownloads} total
                    </span>
                  </div>
                </div>

                {/* Featured Software */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-muted-foreground mb-3">
                    Featured software in this collection:
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {collection?.software?.map((software, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 bg-muted/50 rounded-lg">
                        <Icon name={software?.icon} size={16} className="text-primary flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-medium text-foreground truncate">
                            {software?.name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {software?.downloads}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {collection?.tags?.map((tag, index) => (
                      <span
                        key={index}
                        className={`px-2 py-1 ${collection?.bgColor} ${collection?.textColor} rounded-full text-xs font-medium`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <Button
                    variant="default"
                    size="sm"
                    fullWidth
                    iconName="Download"
                    iconPosition="left"
                    className="flex-1"
                  >
                    Download Collection
                  </Button>
                  <Link to={`/search-results?collection=${collection?.id}`}>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Eye"
                      iconPosition="left"
                    >
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Collection Benefits */}
        <div className="bg-card rounded-xl shadow-soft border border-border p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Why Choose Our Collections?
            </h3>
            <p className="text-muted-foreground">
              Save time and discover the perfect software combinations for your workflow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Users" size={32} className="text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Expert Curated</h4>
              <p className="text-sm text-muted-foreground">
                Handpicked by industry professionals and community experts
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Shield" size={32} className="text-success" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Tested & Safe</h4>
              <p className="text-sm text-muted-foreground">
                All software thoroughly tested for compatibility and security
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Zap" size={32} className="text-accent" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">One-Click Install</h4>
              <p className="text-sm text-muted-foreground">
                Download entire collections with a single click
              </p>
            </div>
          </div>
        </div>

        {/* View All Collections */}
        <div className="text-center mt-8">
          <Link to="/search-results?collections=true">
            <Button variant="outline" size="lg" iconName="Grid3X3" iconPosition="left">
              Browse All Collections
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;