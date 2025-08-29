import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const AccountSettings = () => {
  const [profile, setProfile] = useState({
    name: "John Anderson",
    email: "john.anderson@email.com",
    username: "johnanderson",
    location: "us",
    timezone: "est",
    language: "en"
  });

  const [isEditing, setIsEditing] = useState(false);

  const locationOptions = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' },
    { value: 'de', label: 'Germany' }
  ];

  const timezoneOptions = [
    { value: 'est', label: 'Eastern Time (EST)' },
    { value: 'pst', label: 'Pacific Time (PST)' },
    { value: 'cst', label: 'Central Time (CST)' },
    { value: 'mst', label: 'Mountain Time (MST)' },
    { value: 'utc', label: 'UTC' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
    { value: 'it', label: 'Italian' }
  ];

  const handleInputChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Save profile changes
    console.log('Saving profile:', profile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Reset changes
    setIsEditing(false);
  };

  const handleExportData = () => {
    // Export user data
    console.log('Exporting user data...');
  };

  const handleDeleteAccount = () => {
    // Delete account confirmation
    console.log('Delete account requested...');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Settings" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Account Settings</h3>
        </div>
        {!isEditing && (
          <Button variant="outline" iconName="Edit" onClick={() => setIsEditing(true)}>
            Edit Profile
          </Button>
        )}
      </div>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            type="text"
            value={profile?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            disabled={!isEditing}
          />
          
          <Input
            label="Username"
            type="text"
            value={profile?.username}
            onChange={(e) => handleInputChange('username', e?.target?.value)}
            disabled={!isEditing}
          />
          
          <Input
            label="Email Address"
            type="email"
            value={profile?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            disabled={!isEditing}
            description="Used for notifications and account recovery"
          />
          
          <Select
            label="Location"
            options={locationOptions}
            value={profile?.location}
            onChange={(value) => handleInputChange('location', value)}
            disabled={!isEditing}
          />
          
          <Select
            label="Timezone"
            options={timezoneOptions}
            value={profile?.timezone}
            onChange={(value) => handleInputChange('timezone', value)}
            disabled={!isEditing}
          />
          
          <Select
            label="Language"
            options={languageOptions}
            value={profile?.language}
            onChange={(value) => handleInputChange('language', value)}
            disabled={!isEditing}
          />
        </div>

        {isEditing && (
          <div className="flex justify-end space-x-3 pt-4 border-t border-border">
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button variant="default" iconName="Save" onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        )}

        <div className="border-t border-border pt-6">
          <h4 className="font-medium text-foreground mb-4">Privacy & Data</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium text-foreground">Download Data</p>
                <p className="text-sm text-muted-foreground">
                  Export your download history and preferences
                </p>
              </div>
              <Button variant="outline" iconName="Download" onClick={handleExportData}>
                Export
              </Button>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium text-foreground">Account Security</p>
                <p className="text-sm text-muted-foreground">
                  Change password and security settings
                </p>
              </div>
              <Button variant="outline" iconName="Shield">
                Security
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <h4 className="font-medium text-error mb-4">Danger Zone</h4>
          <div className="p-4 bg-error/5 border border-error/20 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-error">Delete Account</p>
                <p className="text-sm text-muted-foreground">
                  Permanently delete your account and all associated data
                </p>
              </div>
              <Button variant="destructive" iconName="Trash2" onClick={handleDeleteAccount}>
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;