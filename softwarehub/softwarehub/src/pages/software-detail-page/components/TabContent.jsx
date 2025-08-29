import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TabContent = ({ software }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [reviewSort, setReviewSort] = useState('helpful');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'FileText' },
    { id: 'reviews', label: 'Reviews', icon: 'MessageSquare' },
    { id: 'versions', label: 'Version History', icon: 'Clock' },
    { id: 'alternatives', label: 'Alternatives', icon: 'Shuffle' }
  ];

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={14} className="text-warning fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="StarHalf" size={14} className="text-warning fill-current" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={14} className="text-muted-foreground" />
      );
    }

    return stars;
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-3">About {software?.name}</h3>
        <p className="text-muted-foreground leading-relaxed">{software?.description}</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Key Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {software?.features?.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3">
              <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-foreground">{feature?.title}</h4>
                <p className="text-sm text-muted-foreground">{feature?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">What's New</h3>
        <div className="bg-muted rounded-lg p-4">
          <h4 className="font-medium text-foreground mb-2">Version {software?.version}</h4>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {software?.changelog?.map((change, index) => (
              <li key={index} className="flex items-start space-x-2">
                <span className="text-primary">•</span>
                <span>{change}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  const renderReviews = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">User Reviews</h3>
        <select
          value={reviewSort}
          onChange={(e) => setReviewSort(e?.target?.value)}
          className="px-3 py-1 border border-border rounded text-sm bg-background"
        >
          <option value="helpful">Most Helpful</option>
          <option value="recent">Most Recent</option>
          <option value="rating">Highest Rating</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-muted rounded-lg p-4">
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-foreground">{software?.rating}</div>
              <div className="flex items-center justify-center space-x-1 mb-1">
                {renderStars(software?.rating)}
              </div>
              <div className="text-sm text-muted-foreground">
                Based on {software?.reviewCount} reviews
              </div>
            </div>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1]?.map((stars) => (
                <div key={stars} className="flex items-center space-x-2 text-sm">
                  <span className="w-3">{stars}</span>
                  <Icon name="Star" size={12} className="text-warning" />
                  <div className="flex-1 bg-border rounded-full h-2">
                    <div
                      className="bg-warning h-2 rounded-full"
                      style={{ width: `${(software?.ratingBreakdown?.[stars] / software?.reviewCount) * 100}%` }}
                    />
                  </div>
                  <span className="text-muted-foreground w-8 text-right">
                    {software?.ratingBreakdown?.[stars]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          {software?.reviews?.map((review) => (
            <div key={review?.id} className="border border-border rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Image
                  src={review?.user?.avatar}
                  alt={review?.user?.name}
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-medium text-foreground">{review?.user?.name}</h4>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1">
                          {renderStars(review?.rating)}
                        </div>
                        <span className="text-sm text-muted-foreground">{review?.date}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-3">{review?.comment}</p>
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1 text-sm text-muted-foreground hover:text-foreground">
                      <Icon name="ThumbsUp" size={14} />
                      <span>Helpful ({review?.helpful})</span>
                    </button>
                    <button className="flex items-center space-x-1 text-sm text-muted-foreground hover:text-foreground">
                      <Icon name="ThumbsDown" size={14} />
                      <span>Not Helpful ({review?.notHelpful})</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderVersions = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Version History</h3>
      <div className="space-y-4">
        {software?.versionHistory?.map((version) => (
          <div key={version?.version} className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="font-medium text-foreground">Version {version?.version}</h4>
                <p className="text-sm text-muted-foreground">{version?.date}</p>
              </div>
              <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
                Download
              </Button>
            </div>
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-foreground">Changes:</h5>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {version?.changes?.map((change, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-primary">•</span>
                    <span>{change}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAlternatives = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Similar Software</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {software?.alternatives?.map((alt) => (
          <div key={alt?.id} className="border border-border rounded-lg p-4 hover:shadow-elevated transition-smooth">
            <div className="flex items-start space-x-3">
              <Image
                src={alt?.icon}
                alt={`${alt?.name} icon`}
                className="w-12 h-12 rounded-lg"
              />
              <div className="flex-1">
                <h4 className="font-medium text-foreground mb-1">{alt?.name}</h4>
                <p className="text-sm text-muted-foreground mb-2">{alt?.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {renderStars(alt?.rating)}
                    <span className="text-sm text-muted-foreground">({alt?.reviews})</span>
                  </div>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'reviews':
        return renderReviews();
      case 'versions':
        return renderVersions();
      case 'alternatives':
        return renderAlternatives();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </nav>
      </div>
      {/* Tab Content */}
      <div className="py-4">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default TabContent;