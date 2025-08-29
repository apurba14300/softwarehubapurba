import React from 'react';
import Header from '../../components/ui/Header';
import SoftwareGallery from './components/SoftwareGallery';
import DownloadSection from './components/DownloadSection';
import SoftwareInfo from './components/SoftwareInfo';
import TabContent from './components/TabContent';
import RelatedSoftware from './components/RelatedSoftware';
import StickyDownloadBar from './components/StickyDownloadBar';

const SoftwareDetailPage = () => {
  // Mock software data
  const software = {
    id: 1,
    name: "Adobe Photoshop 2024",
    tagline: "Professional image editing and graphic design software",
    version: "25.1.0",
    rating: 4.6,
    reviewCount: 12847,
    downloadCount: 2847392,
    fileSize: 2147483648, // 2GB in bytes
    lastUpdated: "Dec 15, 2024",
    isTrending: true,
    icon: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center",
    description: `Adobe Photoshop is the industry-standard software for digital image processing and editing, used by photographers, graphic designers, web designers, and digital artists worldwide. With its comprehensive set of tools and features, Photoshop enables users to create, enhance, and manipulate images with professional precision.

From basic photo corrections to complex digital artwork, Photoshop provides everything you need to bring your creative vision to life. The software includes advanced features like AI-powered tools, 3D capabilities, and seamless integration with other Adobe Creative Cloud applications.`,
    developer: {
      name: "Adobe Inc.",
      website: "adobe.com",
      avatar: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop&crop=center"
    },
    systemRequirements: {
      os: "Windows 10 (64-bit) v1903 or later",
      processor: "Intel or AMD processor with 64-bit support",
      memory: "8 GB RAM (16 GB recommended)",
      storage: "4 GB available hard-disk space"
    },
    categories: ["Photo Editing", "Graphic Design", "Creative Tools", "Professional Software"],
    languages: ["English", "Spanish", "French", "German", "Japanese", "Chinese", "Korean"],
    features: [
      {
        title: "AI-Powered Tools",
        description: "Advanced artificial intelligence features for automatic selections, sky replacement, and neural filters"
      },
      {
        title: "Professional Retouching",
        description: "Comprehensive tools for photo restoration, beauty retouching, and professional image enhancement"
      },
      {
        title: "Creative Compositing",
        description: "Layer-based editing with advanced blending modes, masks, and adjustment layers"
      },
      {
        title: "3D Design Capabilities",
        description: "Create and edit 3D objects, apply textures, and render realistic 3D scenes"
      },
      {
        title: "Typography Tools",
        description: "Advanced text editing with support for OpenType fonts, variable fonts, and creative text effects"
      },
      {
        title: "Cloud Integration",
        description: "Seamless sync with Creative Cloud for access to fonts, libraries, and collaborative features"
      }
    ],
    changelog: [
      "Improved performance for large files and complex operations",
      "New AI-powered background removal tool",
      "Enhanced support for HDR images and wide color gamuts",
      "Updated user interface with improved accessibility features",
      "Bug fixes and stability improvements"
    ],
    ratingBreakdown: {
      5: 8234,
      4: 2847,
      3: 1234,
      2: 389,
      1: 143
    },
    reviews: [
      {
        id: 1,
        user: {
          name: "Sarah Johnson",
          avatar: "https://randomuser.me/api/portraits/women/32.jpg"
        },
        rating: 5,
        date: "Dec 20, 2024",
        comment: "Absolutely essential for any serious photo editing work. The new AI features are game-changing and save hours of manual work. Performance has improved significantly in this version.",
        helpful: 234,
        notHelpful: 12
      },
      {
        id: 2,
        user: {
          name: "Michael Chen",
          avatar: "https://randomuser.me/api/portraits/men/45.jpg"
        },
        rating: 4,
        date: "Dec 18, 2024",
        comment: "Great software with powerful features. The learning curve is steep but worth it. Would love to see better performance on older hardware.",
        helpful: 156,
        notHelpful: 8
      },
      {
        id: 3,
        user: {
          name: "Emma Rodriguez",
          avatar: "https://randomuser.me/api/portraits/women/28.jpg"
        },
        rating: 5,
        date: "Dec 15, 2024",
        comment: "The industry standard for a reason. Every update brings valuable improvements. The subscription model is worth it for professionals.",
        helpful: 189,
        notHelpful: 15
      }
    ],
    versionHistory: [
      {
        version: "25.1.0",
        date: "December 15, 2024",
        changes: [
          "Improved performance for large files",
          "New AI-powered background removal",
          "Enhanced HDR support",
          "UI accessibility improvements"
        ]
      },
      {
        version: "25.0.1",
        date: "November 28, 2024",
        changes: [
          "Bug fixes for layer blending modes",
          "Stability improvements for 3D rendering",
          "Fixed memory leak in filter gallery"
        ]
      },
      {
        version: "25.0.0",
        date: "October 18, 2024",
        changes: [
          "Major UI redesign with dark mode improvements",
          "New neural filters for portrait enhancement",
          "Improved brush engine performance",
          "Enhanced cloud sync capabilities"
        ]
      }
    ],
    alternatives: [
      {
        id: 2,
        name: "GIMP",
        description: "Free and open-source image editor with professional features",
        icon: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=48&h=48&fit=crop&crop=center",
        rating: 4.2,
        reviews: 5643
      },
      {
        id: 3,
        name: "Affinity Photo",
        description: "Professional photo editing software with one-time purchase",
        icon: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=48&h=48&fit=crop&crop=center",
        rating: 4.5,
        reviews: 3421
      },
      {
        id: 4,
        name: "Canva Pro",
        description: "User-friendly design tool with templates and AI features",
        icon: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=48&h=48&fit=crop&crop=center",
        rating: 4.4,
        reviews: 8932
      }
    ]
  };

  // Mock screenshots and videos
  const screenshots = [
    {
      type: 'image',
      url: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop&crop=center"
    },
    {
      type: 'image',
      url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=center"
    },
    {
      type: 'image',
      url: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800&h=600&fit=crop&crop=center"
    },
    {
      type: 'image',
      url: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop&crop=center"
    }
  ];

  const videos = [
    {
      type: 'video',
      url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop&crop=center"
    }
  ];

  // Mock related software
  const relatedSoftware = [
    {
      id: 5,
      name: "Adobe Illustrator",
      description: "Vector graphics editor for logos, icons, and illustrations",
      icon: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=48&h=48&fit=crop&crop=center",
      rating: 4.5,
      reviews: 9876,
      downloads: 1234567,
      category: "Vector Graphics"
    },
    {
      id: 6,
      name: "Sketch",
      description: "Digital design toolkit for UI/UX designers",
      icon: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=48&h=48&fit=crop&crop=center",
      rating: 4.3,
      reviews: 6543,
      downloads: 876543,
      category: "UI Design"
    },
    {
      id: 7,
      name: "Figma",
      description: "Collaborative interface design tool",
      icon: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=48&h=48&fit=crop&crop=center",
      rating: 4.7,
      reviews: 12345,
      downloads: 2345678,
      category: "UI Design"
    },
    {
      id: 8,
      name: "Lightroom",
      description: "Photo editing and organization software",
      icon: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=48&h=48&fit=crop&crop=center",
      rating: 4.4,
      reviews: 8765,
      downloads: 1567890,
      category: "Photo Editing"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left Column - Screenshots */}
            <div className="lg:col-span-2">
              <SoftwareGallery screenshots={screenshots} videos={videos} />
            </div>

            {/* Right Column - Software Info & Download */}
            <div className="lg:col-span-1 space-y-6">
              <SoftwareInfo software={software} />
            </div>

            {/* Download Section */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <DownloadSection software={software} />
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-12">
            {/* Tab Content */}
            <div className="lg:col-span-3">
              <TabContent software={software} />
            </div>

            {/* Related Software Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <RelatedSoftware relatedSoftware={relatedSoftware} />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Download Bar for Mobile */}
      <StickyDownloadBar software={software} />
    </div>
  );
};

export default SoftwareDetailPage;