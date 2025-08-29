import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';

import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import ReviewCard from './components/ReviewCard';
import ReviewFilters from './components/ReviewFilters';
import ExpertProfile from './components/ExpertProfile';
import CommunityCollection from './components/CommunityCollection';
import ReviewStats from './components/ReviewStats';
import WriteReviewModal from './components/WriteReviewModal';

const CommunityReviews = () => {
  const [activeTab, setActiveTab] = useState('reviews');
  const [searchQuery, setSearchQuery] = useState('');
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);
  const [filters, setFilters] = useState({
    rating: 'all',
    userType: 'all',
    sortBy: 'newest',
    timeFrame: 'all'
  });

  // Mock data for reviews
  const mockReviews = [
    {
      id: 1,
      user: {
        name: "Sarah Johnson",
        avatar: "https://randomuser.me/api/portraits/women/32.jpg",
        isVerified: true,
        isExpert: true,
        reviewCount: 127
      },
      software: {
        id: 1,
        name: "Adobe Photoshop",
        icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center",
        version: "2024.1"
      },
      title: "Industry standard for professional photo editing",
      content: `Adobe Photoshop continues to be the gold standard for professional photo editing and digital art creation. The latest version brings significant improvements in AI-powered features, particularly the new Content-Aware Fill and Sky Replacement tools.\n\nThe interface remains intuitive for experienced users while offering guided tutorials for newcomers. Performance has notably improved with better GPU acceleration and memory management.`,
      rating: {
        overall: 5,
        functionality: 5,
        easeOfUse: 4,
        value: 4
      },
      pros: [
        "Comprehensive toolset for all editing needs",
        "Excellent integration with Creative Cloud",
        "Regular updates with new features",
        "Strong community and learning resources"
      ],
      cons: [
        "Steep learning curve for beginners",
        "Subscription model can be expensive",
        "Resource intensive on older hardware"
      ],
      helpfulCount: 89,
      unhelpfulCount: 3,
      createdAt: new Date(Date.now() - 86400000 * 2)
    },
    {
      id: 2,
      user: {
        name: "Michael Chen",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        isVerified: true,
        isExpert: false,
        reviewCount: 23
      },
      software: {
        id: 2,
        name: "Visual Studio Code",
        icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=64&h=64&fit=crop&crop=center",
        version: "1.85.0"
      },
      title: "Best free code editor available",
      content: `VS Code has completely transformed my development workflow. The extension ecosystem is incredible, and the built-in Git integration saves me so much time. IntelliSense works flawlessly across multiple languages.`,
      rating: {
        overall: 5,
        functionality: 5,
        easeOfUse: 5,
        value: 5
      },
      pros: [
        "Completely free and open source",
        "Massive extension library",
        "Excellent performance",
        "Great debugging tools"
      ],
      cons: [
        "Can become slow with too many extensions",
        "Memory usage can be high"
      ],
      helpfulCount: 156,
      unhelpfulCount: 8,
      createdAt: new Date(Date.now() - 86400000 * 5)
    },
    {
      id: 3,
      user: {
        name: "Emily Rodriguez",
        avatar: "https://randomuser.me/api/portraits/women/28.jpg",
        isVerified: false,
        isExpert: false,
        reviewCount: 8
      },
      software: {
        id: 3,
        name: "Slack",
        icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center",
        version: "4.35.0"
      },
      title: "Great for team communication but can be overwhelming",
      content: `Slack has been essential for our remote team coordination. The channel organization and file sharing work well, but notifications can become overwhelming without proper configuration.`,
      rating: {
        overall: 4,
        functionality: 4,
        easeOfUse: 3,
        value: 4
      },
      pros: [
        "Excellent team collaboration features",
        "Good integration with other tools",
        "Reliable message delivery"
      ],
      cons: [
        "Notification management is complex",
        "Can be distracting during focused work",
        "Search functionality could be better"
      ],
      helpfulCount: 42,
      unhelpfulCount: 12,
      createdAt: new Date(Date.now() - 86400000 * 7)
    }
  ];

  // Mock data for experts
  const mockExperts = [
    {
      id: 1,
      name: "Dr. Alex Thompson",
      avatar: "https://randomuser.me/api/portraits/men/52.jpg",
      title: "Senior Software Architect at TechCorp",
      bio: "15+ years of experience in enterprise software development and architecture. Specializes in cloud-native applications and developer tools.",
      expertiseAreas: ["Development Tools", "Cloud Computing", "Enterprise Software", "DevOps"],
      reviewCount: 234,
      followerCount: 1847,
      avgRating: 4.8,
      helpfulVotes: 3421,
      reputationScore: 9250,
      joinedDate: "Jan 2019",
      isFollowing: false,
      recentReviews: [
        {
          software: { id: 1, name: "Docker Desktop", icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=32&h=32&fit=crop&crop=center" },
          rating: 5,
          date: "2 days ago"
        },
        {
          software: { id: 2, name: "Kubernetes", icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=32&h=32&fit=crop&crop=center" },
          rating: 4,
          date: "1 week ago"
        }
      ]
    },
    {
      id: 2,
      name: "Maria Santos",
      avatar: "https://randomuser.me/api/portraits/women/41.jpg",
      title: "UX Design Lead at DesignStudio",
      bio: "Passionate about creating user-centered design solutions. Expert in design tools and prototyping software with 12 years of industry experience.",
      expertiseAreas: ["Design Tools", "Prototyping", "User Experience", "Creative Software"],
      reviewCount: 189,
      followerCount: 2103,
      avgRating: 4.9,
      helpfulVotes: 2876,
      reputationScore: 8750,
      joinedDate: "Mar 2020",
      isFollowing: true,
      recentReviews: [
        {
          software: { id: 3, name: "Figma", icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=32&h=32&fit=crop&crop=center" },
          rating: 5,
          date: "3 days ago"
        },
        {
          software: { id: 4, name: "Sketch", icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=32&h=32&fit=crop&crop=center" },
          rating: 4,
          date: "5 days ago"
        }
      ]
    }
  ];

  // Mock data for collections
  const mockCollections = [
    {
      id: 1,
      title: "Essential Developer Tools 2024",
      description: "A curated collection of must-have tools for modern software development, from code editors to deployment platforms.",
      creator: {
        name: "David Kim",
        avatar: "https://randomuser.me/api/portraits/men/33.jpg",
        isVerified: true,
        isExpert: true
      },
      tags: ["development", "productivity", "tools", "2024"],
      software: [
        { id: 1, name: "VS Code", icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=40&h=40&fit=crop&crop=center", rating: 4.9 },
        { id: 2, name: "Git", icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=40&h=40&fit=crop&crop=center", rating: 4.8 },
        { id: 3, name: "Docker", icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=40&h=40&fit=crop&crop=center", rating: 4.7 },
        { id: 4, name: "Postman", icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=40&h=40&fit=crop&crop=center", rating: 4.6 },
        { id: 5, name: "Slack", icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=40&h=40&fit=crop&crop=center", rating: 4.5 },
        { id: 6, name: "Jira", icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=40&h=40&fit=crop&crop=center", rating: 4.2 },
        { id: 7, name: "Figma", icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=40&h=40&fit=crop&crop=center", rating: 4.8 },
        { id: 8, name: "Notion", icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=40&h=40&fit=crop&crop=center", rating: 4.4 },
        { id: 9, name: "Chrome DevTools", icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=40&h=40&fit=crop&crop=center", rating: 4.9 },
        { id: 10, name: "GitHub", icon: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=40&h=40&fit=crop&crop=center", rating: 4.7 }
      ],
      viewCount: 12847,
      likeCount: 892,
      isLiked: false,
      isSaved: true,
      createdAt: new Date(Date.now() - 86400000 * 14),
      updatedAt: new Date(Date.now() - 86400000 * 3)
    },
    {
      id: 2,
      title: "Best Design Tools for Creative Professionals",
      description: "Comprehensive collection of design software for graphic designers, UI/UX designers, and digital artists.",
      creator: {
        name: "Lisa Wang",
        avatar: "https://randomuser.me/api/portraits/women/25.jpg",
        isVerified: true,
        isExpert: true
      },
      tags: ["design", "creative", "graphics", "ui-ux"],
      software: [
        { id: 1, name: "Adobe Photoshop", icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=40&h=40&fit=crop&crop=center", rating: 4.8 },
        { id: 2, name: "Figma", icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=40&h=40&fit=crop&crop=center", rating: 4.9 },
        { id: 3, name: "Sketch", icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=40&h=40&fit=crop&crop=center", rating: 4.6 },
        { id: 4, name: "Adobe Illustrator", icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=40&h=40&fit=crop&crop=center", rating: 4.7 },
        { id: 5, name: "Canva", icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=40&h=40&fit=crop&crop=center", rating: 4.5 },
        { id: 6, name: "InVision", icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=40&h=40&fit=crop&crop=center", rating: 4.3 }
      ],
      viewCount: 8934,
      likeCount: 567,
      isLiked: true,
      isSaved: false,
      createdAt: new Date(Date.now() - 86400000 * 21),
      updatedAt: new Date(Date.now() - 86400000 * 7)
    }
  ];

  // Mock stats data
  const mockStats = {
    averageRating: 4.3,
    totalReviews: 45672,
    responseRate: 87,
    ratingDistribution: {
      5: 18234,
      4: 15678,
      3: 8934,
      2: 2156,
      1: 670
    },
    weeklyReviews: 234,
    monthlyReviews: 1847,
    growthRate: 12.5,
    verifiedPercentage: 68,
    expertReviews: 892,
    totalHelpfulVotes: 123456
  };

  const tabs = [
    { id: 'reviews', label: 'Reviews', icon: 'MessageSquare', count: mockReviews?.length },
    { id: 'experts', label: 'Expert Contributors', icon: 'Award', count: mockExperts?.length },
    { id: 'collections', label: 'Community Collections', icon: 'Bookmark', count: mockCollections?.length },
    { id: 'stats', label: 'Statistics', icon: 'BarChart3', count: null }
  ];

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      rating: 'all',
      userType: 'all',
      sortBy: 'newest',
      timeFrame: 'all'
    });
  };

  const handleVote = (reviewId, voteType) => {
    console.log('Vote:', reviewId, voteType);
  };

  const handleReport = (reviewId) => {
    console.log('Report:', reviewId);
  };

  const handleFollow = (expertId, isFollowing) => {
    console.log('Follow:', expertId, isFollowing);
  };

  const handleLikeCollection = (collectionId, isLiked) => {
    console.log('Like collection:', collectionId, isLiked);
  };

  const handleSaveCollection = (collectionId, isSaved) => {
    console.log('Save collection:', collectionId, isSaved);
  };

  const handleWriteReview = (reviewData) => {
    console.log('New review:', reviewData);
  };

  const filteredReviews = mockReviews?.filter(review => {
    if (searchQuery && !review?.software?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) &&
        !review?.content?.toLowerCase()?.includes(searchQuery?.toLowerCase())) {
      return false;
    }
    return true;
  });

  useEffect(() => {
    document.title = 'Community Reviews - SoftwareHub';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-accent/5 to-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
            <div className="text-center mb-8">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Community Reviews
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Discover what real users think about software. Read detailed reviews, follow expert contributors, 
                and explore curated collections from our trusted community.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
              <div className="relative flex-1 w-full">
                <Icon name="Search" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search reviews, software, or contributors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e?.target?.value)}
                  className="pl-10 pr-4 py-3 w-full bg-background border-border focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <Button
                variant="default"
                size="lg"
                onClick={() => setIsWriteReviewOpen(true)}
                iconName="PenTool"
                iconPosition="left"
              >
                Write Review
              </Button>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <section className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="flex items-center space-x-1 overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                  {tab?.count !== null && (
                    <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
                      {tab?.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          {activeTab === 'reviews' && (
            <div className="space-y-8">
              <ReviewFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
              />
              
              <div className="space-y-6">
                {filteredReviews?.map((review) => (
                  <ReviewCard
                    key={review?.id}
                    review={review}
                    onVote={handleVote}
                    onReport={handleReport}
                  />
                ))}
              </div>
              
              {filteredReviews?.length === 0 && (
                <div className="text-center py-12">
                  <Icon name="MessageSquare" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No reviews found</h3>
                  <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'experts' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {mockExperts?.map((expert) => (
                <ExpertProfile
                  key={expert?.id}
                  expert={expert}
                  onFollow={handleFollow}
                />
              ))}
            </div>
          )}

          {activeTab === 'collections' && (
            <div className="space-y-8">
              {mockCollections?.map((collection) => (
                <CommunityCollection
                  key={collection?.id}
                  collection={collection}
                  onLike={handleLikeCollection}
                  onSave={handleSaveCollection}
                />
              ))}
            </div>
          )}

          {activeTab === 'stats' && (
            <ReviewStats stats={mockStats} />
          )}
        </section>
      </main>
      {/* Write Review Modal */}
      <WriteReviewModal
        isOpen={isWriteReviewOpen}
        onClose={() => setIsWriteReviewOpen(false)}
        onSubmit={handleWriteReview}
        software={{
          name: "Select Software",
          icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center"
        }}
      />
    </div>
  );
};

export default CommunityReviews;