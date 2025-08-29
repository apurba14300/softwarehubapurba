import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const DownloadSection = ({ software }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    // Simulate download process
    setTimeout(() => {
      setIsDownloading(false);
      // In real app, this would trigger the actual download
      console.log('Download started for:', software?.name);
    }, 2000);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-4">
      {/* Primary Download Button */}
      <Button
        variant="default"
        size="lg"
        fullWidth
        loading={isDownloading}
        iconName="Download"
        iconPosition="left"
        onClick={handleDownload}
        className="text-lg font-semibold"
      >
        {isDownloading ? 'Downloading...' : 'Download Now'}
      </Button>
      {/* Download Info */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center space-x-2">
          <Icon name="HardDrive" size={16} className="text-muted-foreground" />
          <span className="text-muted-foreground">Size:</span>
          <span className="font-medium">{formatFileSize(software?.fileSize)}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={16} className="text-muted-foreground" />
          <span className="text-muted-foreground">Updated:</span>
          <span className="font-medium">{software?.lastUpdated}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Tag" size={16} className="text-muted-foreground" />
          <span className="text-muted-foreground">Version:</span>
          <span className="font-medium">{software?.version}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Download" size={16} className="text-muted-foreground" />
          <span className="text-muted-foreground">Downloads:</span>
          <span className="font-medium">{software?.downloadCount?.toLocaleString()}</span>
        </div>
      </div>
      {/* Security Status */}
      <div className="border-t border-border pt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Security Status</span>
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={16} className="text-success" />
            <span className="text-sm text-success font-medium">Verified Safe</span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Malware Scan:</span>
            <span className="text-success">Clean</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Privacy Score:</span>
            <span className="text-success">9.2/10</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Digital Signature:</span>
            <span className="text-success">Verified</span>
          </div>
        </div>
      </div>
      {/* Alternative Downloads */}
      <div className="border-t border-border pt-4">
        <h4 className="text-sm font-medium mb-2">Alternative Downloads</h4>
        <div className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            iconName="ExternalLink"
            iconPosition="right"
          >
            Download from Official Site
          </Button>
          <Button
            variant="outline"
            size="sm"
            fullWidth
            iconName="Archive"
            iconPosition="left"
          >
            Previous Versions
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DownloadSection;