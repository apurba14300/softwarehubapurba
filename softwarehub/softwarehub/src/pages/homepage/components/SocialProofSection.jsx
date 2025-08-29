import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SocialProofSection = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'UI/UX Designer',
      company: 'TechCorp',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      content: `SoftwareHub has become my go-to platform for discovering design tools. The curated collections saved me hours of research, and I found some amazing hidden gems I wouldn't have discovered otherwise.`,rating: 5,software: 'Figma Desktop'
    },
    {
      id: 2,
      name: 'Marcus Johnson',role: 'Full Stack Developer',company: 'StartupXYZ',avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      content: `The Developer Power Pack collection is incredible! Everything I need for my development workflow in one place. The security scanning gives me peace of mind when downloading new tools.`,
      rating: 5,
      software: 'VS Code Extensions'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',role: 'Content Creator',company: 'Freelancer',avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',content: `As a freelancer, I need reliable software recommendations. SoftwareHub's community reviews and expert curation help me make informed decisions without breaking the bank.`,
      rating: 5,
      software: 'Creative Suite'
    }
  ];

  const achievements = [
    {
      icon: 'Award',
      title: 'Editor\'s Choice Awards',
      description: 'Recognized by top tech publications',
      count: '25+'
    },
    {
      icon: 'Shield',
      title: 'Security Certifications',
      description: '100% malware-free guarantee',
      count: '15K+'
    },
    {
      icon: 'Users',
      title: 'Trusted by Professionals',
      description: 'From Fortune 500 to startups',
      count: '2.1M'
    },
    {
      icon: 'Star',
      title: 'Average Rating',
      description: 'Across all software listings',
      count: '4.8/5'
    }
  ];

  const recentActivity = [
    {
      user: 'Alex M.',
      action: 'downloaded',
      software: 'Adobe Photoshop',
      time: '2 minutes ago',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
    },
    {
      user: 'Jessica L.',
      action: 'reviewed',
      software: 'Visual Studio Code',
      time: '5 minutes ago',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
    },
    {
      user: 'David K.',
      action: 'downloaded',
      software: 'Slack Desktop',
      time: '8 minutes ago',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
    },
    {
      user: 'Maria S.',
      action: 'added to wishlist',
      software: 'Figma',
      time: '12 minutes ago',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face'
    },
    {
      user: 'Tom R.',
      action: 'downloaded',
      software: 'Discord',
      time: '15 minutes ago',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
    }
  ];

  const renderStars = (rating) => {
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)]?.map((_, i) => (
          <Icon
            key={i}
            name="Star"
            size={16}
            className={i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Trusted by Millions Worldwide
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join a community of professionals, creators, and enthusiasts who rely on SoftwareHub for their software needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Testimonials */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold text-foreground mb-6">What Our Users Say</h3>
            <div className="space-y-6">
              {testimonials?.map((testimonial) => (
                <div key={testimonial?.id} className="bg-card rounded-xl shadow-soft border border-border p-6">
                  <div className="flex items-start space-x-4">
                    <Image
                      src={testimonial?.avatar}
                      alt={testimonial?.name}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-foreground">{testimonial?.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {testimonial?.role} at {testimonial?.company}
                          </p>
                        </div>
                        {renderStars(testimonial?.rating)}
                      </div>
                      <p className="text-muted-foreground mb-3 leading-relaxed">
                        {testimonial?.content}
                      </p>
                      <div className="flex items-center space-x-2 text-sm">
                        <Icon name="Download" size={14} className="text-primary" />
                        <span className="text-primary font-medium">Downloaded {testimonial?.software}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real-time Activity */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6">Live Activity</h3>
            <div className="bg-card rounded-xl shadow-soft border border-border p-6">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-foreground">Real-time updates</span>
              </div>
              
              <div className="space-y-4">
                {recentActivity?.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Image
                      src={activity?.avatar}
                      alt={activity?.user}
                      className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">
                        <span className="font-medium">{activity?.user}</span>
                        <span className="text-muted-foreground"> {activity?.action} </span>
                        <span className="font-medium text-primary">{activity?.software}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">{activity?.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 pt-4 border-t border-border">
                <Link to="/community-reviews" className="text-sm text-primary hover:text-primary/80 font-medium">
                  View all community activity →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {achievements?.map((achievement, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={achievement?.icon} size={32} className="text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">{achievement?.count}</div>
              <div className="font-medium text-foreground mb-1">{achievement?.title}</div>
              <div className="text-sm text-muted-foreground">{achievement?.description}</div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-8 border border-primary/10">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Your Security is Our Priority
            </h3>
            <p className="text-muted-foreground">
              Every download is scanned and verified to ensure your safety
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Shield" size={24} className="text-green-600" />
              </div>
              <div className="font-medium text-foreground mb-1">Malware Free</div>
              <div className="text-sm text-muted-foreground">100% Clean</div>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Lock" size={24} className="text-blue-600" />
              </div>
              <div className="font-medium text-foreground mb-1">SSL Secured</div>
              <div className="text-sm text-muted-foreground">256-bit Encryption</div>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="CheckCircle" size={24} className="text-purple-600" />
              </div>
              <div className="font-medium text-foreground mb-1">Verified</div>
              <div className="text-sm text-muted-foreground">Publisher Verified</div>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Zap" size={24} className="text-orange-600" />
              </div>
              <div className="font-medium text-foreground mb-1">Fast Downloads</div>
              <div className="text-sm text-muted-foreground">CDN Powered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;