import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import StatsCard from './components/StatsCard';
import DownloadHistoryCard from './components/DownloadHistoryCard';
import WishlistCard from './components/WishlistCard';
import RecommendationCard from './components/RecommendationCard';
import ActivityItem from './components/ActivityItem';
import NotificationSettings from './components/NotificationSettings';
import AccountSettings from './components/AccountSettings';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock user data
  const userData = {
    name: "John Anderson",
    email: "john.anderson@email.com",
    joinDate: "March 2023",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  };

  // Mock stats data
  const statsData = [
    {
      title: "Total Downloads",
      value: "47",
      icon: "Download",
      trend: "up",
      trendValue: "+12 this month",
      color: "primary"
    },
    {
      title: "Wishlist Items",
      value: "23",
      icon: "Heart",
      trend: "up",
      trendValue: "+5 this week",
      color: "accent"
    },
    {
      title: "Reviews Written",
      value: "15",
      icon: "MessageSquare",
      trend: "up",
      trendValue: "+3 this month",
      color: "success"
    },
    {
      title: "Updates Available",
      value: "8",
      icon: "RefreshCw",
      trend: "down",
      trendValue: "-2 from last week",
      color: "warning"
    }
  ];

  // Mock download history
  const downloadHistory = [
    {
      id: "vs-code",
      name: "Visual Studio Code",
      version: "1.84.2",
      size: "95.2 MB",
      icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=100&h=100&fit=crop",
      downloadDate: "2 days ago",
      status: "installed",
      rating: 4.9,
      downloads: "50M+",
      hasUpdate: true,
      latestVersion: "1.85.0"
    },
    {
      id: "figma",
      name: "Figma Desktop",
      version: "116.15.7",
      size: "78.5 MB",
      icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
      downloadDate: "1 week ago",
      status: "installed",
      rating: 4.8,
      downloads: "10M+",
      hasUpdate: false
    },
    {
      id: "discord",
      name: "Discord",
      version: "1.0.9013",
      size: "142.8 MB",
      icon: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=100&h=100&fit=crop",
      downloadDate: "2 weeks ago",
      status: "pending",
      rating: 4.7,
      downloads: "100M+",
      hasUpdate: true,
      latestVersion: "1.0.9014"
    },
    {
      id: "notion",
      name: "Notion Desktop",
      version: "2.0.18",
      size: "89.3 MB",
      icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
      downloadDate: "3 weeks ago",
      status: "failed",
      rating: 4.6,
      downloads: "20M+",
      hasUpdate: false
    }
  ];

  // Mock wishlist data
  const wishlistData = [
    {
      id: "photoshop",
      name: "Adobe Photoshop",
      category: "Photo Editing",
      size: "2.1 GB",
      icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
      addedDate: "3 days ago",
      description: "Professional photo editing and graphic design software with advanced tools and features.",
      rating: 4.8,
      downloads: "500M+",
      price: "$20.99/mo"
    },
    {
      id: "blender",
      name: "Blender",
      category: "3D Modeling",
      size: "287 MB",
      icon: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=100&h=100&fit=crop",
      addedDate: "1 week ago",
      description: "Free and open-source 3D creation suite supporting modeling, rigging, animation, and more.",
      rating: 4.7,
      downloads: "15M+",
      price: "Free"
    },
    {
      id: "unity",
      name: "Unity Hub",
      category: "Game Development",
      size: "1.2 GB",
      icon: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=100&h=100&fit=crop",
      addedDate: "2 weeks ago",
      description: "Complete game development platform for creating 2D and 3D games across multiple platforms.",
      rating: 4.5,
      downloads: "25M+",
      price: "Free"
    }
  ];

  // Mock recommendations
  const recommendationsData = [
    {
      id: "obs-studio",
      name: "OBS Studio",
      category: "Video Recording",
      size: "89.4 MB",
      icon: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop",
      description: "Free and open-source software for video recording and live streaming.",
      rating: 4.8,
      downloads: "30M+",
      reason: "similar"
    },
    {
      id: "canva",
      name: "Canva Desktop",
      category: "Design",
      size: "156.2 MB",
      icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
      description: "Easy-to-use design tool for creating graphics, presentations, and social media content.",
      rating: 4.6,
      downloads: "40M+",
      reason: "trending"
    },
    {
      id: "postman",
      name: "Postman",
      category: "Development",
      size: "178.9 MB",
      icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=100&h=100&fit=crop",
      description: "API development environment for testing, documenting, and sharing APIs.",
      rating: 4.7,
      downloads: "20M+",
      reason: "category"
    },
    {
      id: "slack",
      name: "Slack Desktop",
      category: "Communication",
      size: "145.7 MB",
      icon: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=100&h=100&fit=crop",
      description: "Team collaboration and communication platform for modern workplaces.",
      rating: 4.5,
      downloads: "50M+",
      reason: "new"
    }
  ];

  // Mock activity data
  const activityData = [
    {
      id: 1,
      type: "download",
      description: "Downloaded",
      software: {
        id: "vs-code",
        name: "Visual Studio Code",
        icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=50&h=50&fit=crop"
      },
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    {
      id: 2,
      type: "review",
      description: "Wrote a review for",
      software: {
        id: "figma",
        name: "Figma Desktop",
        icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=50&h=50&fit=crop"
      },
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    },
    {
      id: 3,
      type: "wishlist",
      description: "Added to wishlist",
      software: {
        id: "photoshop",
        name: "Adobe Photoshop",
        icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=50&h=50&fit=crop"
      },
      timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
    },
    {
      id: 4,
      type: "update",
      description: "Updated",
      software: {
        id: "discord",
        name: "Discord",
        icon: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=50&h=50&fit=crop"
      },
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    },
    {
      id: 5,
      type: "install",
      description: "Successfully installed",
      software: {
        id: "notion",
        name: "Notion Desktop",
        icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=50&h=50&fit=crop"
      },
      timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'downloads', label: 'Downloads', icon: 'Download' },
    { id: 'wishlist', label: 'Wishlist', icon: 'Heart' },
    { id: 'recommendations', label: 'For You', icon: 'Sparkles' },
    { id: 'activity', label: 'Activity', icon: 'Activity' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' },
    { id: 'settings', label: 'Settings', icon: 'Settings' }
  ];

  const handleRemoveFromWishlist = (softwareId) => {
    console.log('Removing from wishlist:', softwareId);
  };

  const handleDownloadSoftware = (softwareId) => {
    console.log('Downloading software:', softwareId);
  };

  const handleAddToWishlist = (softwareId) => {
    console.log('Adding to wishlist:', softwareId);
  };

  const handleDismissRecommendation = (softwareId) => {
    console.log('Dismissing recommendation:', softwareId);
  };

  const filteredDownloads = downloadHistory?.filter(software =>
    software?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const filteredWishlist = wishlistData?.filter(software =>
    software?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  useEffect(() => {
    document.title = 'User Dashboard - SoftwareHub';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          {/* User Profile Header */}
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
                  <img 
                    src={userData?.avatar} 
                    alt={userData?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">{userData?.name}</h1>
                  <p className="text-muted-foreground">{userData?.email}</p>
                  <p className="text-sm text-muted-foreground">Member since {userData?.joinDate}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button variant="outline" iconName="Share">
                  Share Profile
                </Button>
                <Button variant="default" iconName="Settings">
                  Edit Profile
                </Button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="bg-card border border-border rounded-lg mb-8">
            <div className="flex overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                    activeTab === tab?.id
                      ? 'text-primary border-primary bg-primary/5' :'text-muted-foreground border-transparent hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statsData?.map((stat, index) => (
                  <StatsCard key={index} {...stat} />
                ))}
              </div>

              {/* Quick Actions */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Link to="/search-results" className="group">
                    <div className="p-4 border border-border rounded-lg hover:shadow-soft transition-smooth group-hover:border-primary/50">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 text-primary rounded-lg">
                          <Icon name="Search" size={20} />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Discover Software</p>
                          <p className="text-sm text-muted-foreground">Find new tools and apps</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                  
                  <Link to="/category-landing-pages" className="group">
                    <div className="p-4 border border-border rounded-lg hover:shadow-soft transition-smooth group-hover:border-primary/50">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-accent/10 text-accent rounded-lg">
                          <Icon name="Grid3X3" size={20} />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Browse Categories</p>
                          <p className="text-sm text-muted-foreground">Explore by software type</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                  
                  <Link to="/community-reviews" className="group">
                    <div className="p-4 border border-border rounded-lg hover:shadow-soft transition-smooth group-hover:border-primary/50">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-success/10 text-success rounded-lg">
                          <Icon name="MessageSquare" size={20} />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Community Reviews</p>
                          <p className="text-sm text-muted-foreground">Read and write reviews</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Recent Activity & Recommendations */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
                  <div className="space-y-2">
                    {activityData?.slice(0, 5)?.map((activity) => (
                      <ActivityItem key={activity?.id} activity={activity} />
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <Button variant="outline" fullWidth onClick={() => setActiveTab('activity')}>
                      View All Activity
                    </Button>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4">Recommended for You</h2>
                  <div className="space-y-4">
                    {recommendationsData?.slice(0, 3)?.map((software) => (
                      <RecommendationCard
                        key={software?.id}
                        software={software}
                        reason={software?.reason}
                        onAddToWishlist={handleAddToWishlist}
                        onDismiss={handleDismissRecommendation}
                      />
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <Button variant="outline" fullWidth onClick={() => setActiveTab('recommendations')}>
                      View All Recommendations
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'downloads' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">Download History</h2>
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Icon name="Search" size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Search downloads..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e?.target?.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <Button variant="outline" iconName="Filter">
                    Filter
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {filteredDownloads?.map((software) => (
                  <DownloadHistoryCard key={software?.id} software={software} />
                ))}
              </div>

              {filteredDownloads?.length === 0 && (
                <div className="text-center py-12">
                  <Icon name="Download" size={48} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No downloads found</h3>
                  <p className="text-muted-foreground mb-4">
                    {searchQuery ? 'Try adjusting your search terms' : 'Start discovering and downloading software'}
                  </p>
                  <Button variant="default" iconName="Search" onClick={() => setSearchQuery('')}>
                    {searchQuery ? 'Clear Search' : 'Explore Software'}
                  </Button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">My Wishlist</h2>
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Icon name="Search" size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Search wishlist..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e?.target?.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <Button variant="outline" iconName="Share">
                    Share List
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {filteredWishlist?.map((software) => (
                  <WishlistCard
                    key={software?.id}
                    software={software}
                    onRemove={handleRemoveFromWishlist}
                    onDownload={handleDownloadSoftware}
                  />
                ))}
              </div>

              {filteredWishlist?.length === 0 && (
                <div className="text-center py-12">
                  <Icon name="Heart" size={48} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Your wishlist is empty</h3>
                  <p className="text-muted-foreground mb-4">
                    {searchQuery ? 'No items match your search' : 'Save software you want to download later'}
                  </p>
                  <Button variant="default" iconName="Search" onClick={() => setSearchQuery('')}>
                    {searchQuery ? 'Clear Search' : 'Discover Software'}
                  </Button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'recommendations' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">Recommended for You</h2>
                <Button variant="outline" iconName="RefreshCw">
                  Refresh
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recommendationsData?.map((software) => (
                  <RecommendationCard
                    key={software?.id}
                    software={software}
                    reason={software?.reason}
                    onAddToWishlist={handleAddToWishlist}
                    onDismiss={handleDismissRecommendation}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">Activity Timeline</h2>
              
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="space-y-1">
                  {activityData?.map((activity) => (
                    <ActivityItem key={activity?.id} activity={activity} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">Notification Preferences</h2>
              <NotificationSettings />
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">Account Settings</h2>
              <AccountSettings />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;