import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const WriteReviewModal = ({ isOpen, onClose, onSubmit, software }) => {
  const [reviewData, setReviewData] = useState({
    title: '',
    content: '',
    rating: {
      overall: 0,
      functionality: 0,
      easeOfUse: 0,
      value: 0
    },
    pros: [''],
    cons: [''],
    wouldRecommend: true,
    version: ''
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleRatingChange = (category, rating) => {
    setReviewData(prev => ({
      ...prev,
      rating: {
        ...prev?.rating,
        [category]: rating
      }
    }));
  };

  const handleProsConsChange = (type, index, value) => {
    setReviewData(prev => ({
      ...prev,
      [type]: prev?.[type]?.map((item, i) => i === index ? value : item)
    }));
  };

  const addProsConsField = (type) => {
    setReviewData(prev => ({
      ...prev,
      [type]: [...prev?.[type], '']
    }));
  };

  const removeProsConsField = (type, index) => {
    setReviewData(prev => ({
      ...prev,
      [type]: prev?.[type]?.filter((_, i) => i !== index)
    }));
  };

  const renderStarRating = (category, rating) => {
    return (
      <div className="flex items-center space-x-1">
        {Array.from({ length: 5 }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleRatingChange(category, i + 1)}
            className="focus:outline-none focus:ring-2 focus:ring-primary/20 rounded"
          >
            <Icon
              name="Star"
              size={20}
              className={`transition-colors ${
                i < rating 
                  ? "text-warning fill-current hover:text-warning/80" :"text-muted-foreground hover:text-warning/50"
              }`}
            />
          </button>
        ))}
        <span className="ml-2 text-sm font-medium text-foreground">{rating}/5</span>
      </div>
    );
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!reviewData?.title?.trim()) {
      newErrors.title = 'Review title is required';
    }
    
    if (!reviewData?.content?.trim()) {
      newErrors.content = 'Review content is required';
    }
    
    if (reviewData?.rating?.overall === 0) {
      newErrors.overall = 'Overall rating is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSubmit({
        ...reviewData,
        pros: reviewData?.pros?.filter(pro => pro?.trim()),
        cons: reviewData?.cons?.filter(con => con?.trim())
      });
      onClose();
    }
  };

  const recommendOptions = [
    { value: true, label: 'Yes, I recommend this software' },
    { value: false, label: 'No, I do not recommend this software' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-background border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Image
              src={software?.icon || "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=64&h=64&fit=crop&crop=center"}
              alt={software?.name || "Software"}
              className="w-10 h-10 rounded object-cover"
            />
            <div>
              <h2 className="text-xl font-semibold text-foreground">Write a Review</h2>
              <p className="text-sm text-muted-foreground">{software?.name || "Software Name"}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Review Title */}
          <Input
            label="Review Title"
            type="text"
            placeholder="Summarize your experience in one line"
            value={reviewData?.title}
            onChange={(e) => setReviewData(prev => ({ ...prev, title: e?.target?.value }))}
            error={errors?.title}
            required
          />

          {/* Software Version */}
          <Input
            label="Software Version (Optional)"
            type="text"
            placeholder="e.g., 2.1.0"
            value={reviewData?.version}
            onChange={(e) => setReviewData(prev => ({ ...prev, version: e?.target?.value }))}
          />

          {/* Overall Rating */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Overall Rating *
            </label>
            {renderStarRating('overall', reviewData?.rating?.overall)}
            {errors?.overall && (
              <p className="text-sm text-error mt-1">{errors?.overall}</p>
            )}
          </div>

          {/* Detailed Ratings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Functionality
              </label>
              {renderStarRating('functionality', reviewData?.rating?.functionality)}
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Ease of Use
              </label>
              {renderStarRating('easeOfUse', reviewData?.rating?.easeOfUse)}
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Value for Money
              </label>
              {renderStarRating('value', reviewData?.rating?.value)}
            </div>
          </div>

          {/* Review Content */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Your Review *
            </label>
            <textarea
              className="w-full min-h-[120px] px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-vertical"
              placeholder="Share your detailed experience with this software..."
              value={reviewData?.content}
              onChange={(e) => setReviewData(prev => ({ ...prev, content: e?.target?.value }))}
              required
            />
            {errors?.content && (
              <p className="text-sm text-error mt-1">{errors?.content}</p>
            )}
          </div>

          {/* Pros */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              What did you like? (Pros)
            </label>
            <div className="space-y-2">
              {reviewData?.pros?.map((pro, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    type="text"
                    placeholder="Enter a positive point"
                    value={pro}
                    onChange={(e) => handleProsConsChange('pros', index, e?.target?.value)}
                    className="flex-1"
                  />
                  {reviewData?.pros?.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeProsConsField('pros', index)}
                      className="text-error hover:text-error/80"
                    >
                      <Icon name="Minus" size={16} />
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => addProsConsField('pros')}
                iconName="Plus"
                iconPosition="left"
              >
                Add Another Pro
              </Button>
            </div>
          </div>

          {/* Cons */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              What could be improved? (Cons)
            </label>
            <div className="space-y-2">
              {reviewData?.cons?.map((con, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    type="text"
                    placeholder="Enter an area for improvement"
                    value={con}
                    onChange={(e) => handleProsConsChange('cons', index, e?.target?.value)}
                    className="flex-1"
                  />
                  {reviewData?.cons?.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeProsConsField('cons', index)}
                      className="text-error hover:text-error/80"
                    >
                      <Icon name="Minus" size={16} />
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => addProsConsField('cons')}
                iconName="Plus"
                iconPosition="left"
              >
                Add Another Con
              </Button>
            </div>
          </div>

          {/* Recommendation */}
          <Select
            label="Would you recommend this software?"
            options={recommendOptions}
            value={reviewData?.wouldRecommend}
            onChange={(value) => setReviewData(prev => ({ ...prev, wouldRecommend: value }))}
          />

          {/* Submit Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-6 border-t border-border">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" iconName="Send" iconPosition="left">
              Submit Review
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WriteReviewModal;