import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const NotificationSettings = () => {
  const [settings, setSettings] = useState({
    updateAlerts: true,
    securityNotifications: true,
    recommendations: false,
    newsletter: true,
    frequency: 'weekly'
  });

  const frequencyOptions = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'never', label: 'Never' }
  ];

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    // Save notification settings
    console.log('Saving notification settings:', settings);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Bell" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Notification Settings</h3>
        </div>
      </div>
      <div className="space-y-6">
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">Email Notifications</h4>
          
          <Checkbox
            label="Software Update Alerts"
            description="Get notified when your installed software has updates available"
            checked={settings?.updateAlerts}
            onChange={(e) => handleSettingChange('updateAlerts', e?.target?.checked)}
          />
          
          <Checkbox
            label="Security Notifications"
            description="Important security updates and vulnerability alerts"
            checked={settings?.securityNotifications}
            onChange={(e) => handleSettingChange('securityNotifications', e?.target?.checked)}
          />
          
          <Checkbox
            label="Personalized Recommendations"
            description="Software suggestions based on your download history"
            checked={settings?.recommendations}
            onChange={(e) => handleSettingChange('recommendations', e?.target?.checked)}
          />
          
          <Checkbox
            label="Newsletter & Updates"
            description="Weekly digest of new software and platform updates"
            checked={settings?.newsletter}
            onChange={(e) => handleSettingChange('newsletter', e?.target?.checked)}
          />
        </div>

        <div className="border-t border-border pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Notification Frequency"
              description="How often you want to receive digest emails"
              options={frequencyOptions}
              value={settings?.frequency}
              onChange={(value) => handleSettingChange('frequency', value)}
            />
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <h4 className="font-medium text-foreground mb-4">Push Notifications</h4>
          <div className="bg-muted/50 border border-border rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Icon name="Smartphone" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Browser Notifications</p>
                <p className="text-xs text-muted-foreground">
                  Enable browser notifications for instant updates
                </p>
              </div>
              <Button variant="outline" size="sm" iconName="Bell">
                Enable
              </Button>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button variant="outline">
            Reset to Default
          </Button>
          <Button variant="default" iconName="Save" onClick={handleSave}>
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;