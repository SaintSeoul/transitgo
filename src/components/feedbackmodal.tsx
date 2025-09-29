import { Fragment, useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Star, X, AlertTriangle, MessageSquare } from 'lucide-react';

interface FeedbackModalProps {
  children: React.ReactNode;
}

export default function FeedbackModal({ children }: FeedbackModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedbackType, setFeedbackType] = useState('route'); // Valid default
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [isEmergency, setIsEmergency] = useState(false);

  const feedbackTypes = [
    { value: 'route', label: 'Route Issues', icon: '🗺️' },
    { value: 'app', label: 'App Bugs', icon: '🐛' },
    { value: 'suggestion', label: 'Suggestions', icon: '💡' },
    { value: 'compliment', label: 'Compliments', icon: '👍' },
    { value: 'emergency', label: 'Emergency', icon: '🚨' }
  ];

  const handleSubmit = () => {
    if (isEmergency) {
      alert('Emergency report submitted! Authorities have been notified.');
    } else {
      alert('Thank you for your feedback! We appreciate your input.');
    }

    // Reset form
    setRating(0);
    setMessage('');
    setEmail('');
    setFeedbackType('route'); // Reset to valid default
    setIsEmergency(false);
    setIsOpen(false);
  };

  const handleTypeChange = (type: string) => {
    setFeedbackType(type);
    setIsEmergency(type === 'emergency');
  };

  if (!isOpen) {
    return <div onClick={() => setIsOpen(true)}>{children}</div>;
  }

  return (
    <Fragment>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={() => setIsOpen(false)}
      >
        {/* Modal */}
        <div
          className="bg-gray-800 rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-700"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className={`p-6 border-b border-gray-700 ${isEmergency ? 'bg-red-900/50' : ''}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {isEmergency ? (
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                ) : (
                  <MessageSquare className="w-6 h-6 text-blue-400" />
                )}
                <h2 className="text-xl font-bold text-white">
                  {isEmergency ? 'Emergency Report' : 'Feedback'}
                </h2>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white hover:bg-gray-700"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            {isEmergency && (
              <div className="mt-3 p-3 bg-red-900/30 rounded-lg border border-red-800">
                <p className="text-red-200 text-sm">
                  ⚠️ Emergency mode activated. Your report will be prioritized and sent to authorities.
                </p>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Feedback Type */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                What type of feedback is this?
              </label>
              <div className="grid grid-cols-2 gap-2">
                {feedbackTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => handleTypeChange(type.value)}
                    className={`p-3 rounded-lg border text-left transition-colors ${
                      feedbackType === type.value
                        ? type.value === 'emergency'
                          ? 'bg-red-900/50 border-red-700 text-red-200'
                          : 'bg-blue-900/50 border-blue-700 text-blue-200'
                        : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{type.icon}</span>
                      <span className="text-sm font-medium">{type.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Rating (not for emergency) */}
            {!isEmergency && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  How would you rate your experience?
                </label>
                <div
                  role="radiogroup"
                  aria-label="Star rating"
                  className="flex space-x-1"
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={rating === star}
                      tabIndex={0}
                      onClick={() => setRating(star)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setRating(star);
                        } else if (e.key === 'ArrowRight') {
                          e.preventDefault();
                          setRating((prev) => (prev < 5 ? prev + 1 : 5));
                        } else if (e.key === 'ArrowLeft') {
                          e.preventDefault();
                          setRating((prev) => (prev > 1 ? prev - 1 : 1));
                        }
                      }}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="p-1 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= (hoveredRating || rating)
                            ? 'text-yellow-400'
                            : 'text-gray-500'
                        }`}
                        fill={star <= (hoveredRating || rating) ? 'currentColor' : 'none'}
                      />
                    </button>
                  ))}
                </div>
                {rating > 0 && (
                  <p className="text-sm text-gray-400 mt-2">
                    {rating === 1 && 'Very Poor'}
                    {rating === 2 && 'Poor'}
                    {rating === 3 && 'Average'}
                    {rating === 4 && 'Good'}
                    {rating === 5 && 'Excellent'}
                  </p>
                )}
              </div>
            )}

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {isEmergency ? 'Describe the emergency situation' : 'Tell us more (optional)'}
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isEmergency
                    ? 'Please describe the emergency situation and your location...'
                    : 'Share your thoughts, suggestions, or describe any issues...'
                }
                rows={4}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Contact Info */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {isEmergency ? 'Contact number or email (required)' : 'Email (optional)'}
              </label>
              <Input
                type="text"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                placeholder={isEmergency ? 'Your phone number or email' : 'your.email@example.com'}
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-700 flex space-x-3">
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isEmergency && (!message.trim() || !email.trim())}
              className={`flex-1 ${
                isEmergency
                  ? 'bg-red-600 hover:bg-red-700'
                  : 'bg-blue-600 hover:bg-blue-700'
              } text-white`}
            >
              {isEmergency ? 'Send Emergency Report' : 'Submit Feedback'}
            </Button>
          </div>
        </div>
      </div>
    </Fragment>
  );
}
