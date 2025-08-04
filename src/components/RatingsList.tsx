// components/RatingsList.tsx - Improved with better key handling and error boundaries
import React, { useState, useEffect, useMemo } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { ChevronDown, ChevronUp, MessageSquare, AlertCircle, RefreshCw } from 'lucide-react';
import StarRating from './StarRating';

interface Rating {
  id: string;
  rating: number;
  review?: string;
  createdAt: any;
  updatedAt: any;
  user: {
    displayName: string;
    photoURL?: string;
  };
}

interface RatingsListProps {
  ratings: Rating[];
  loading: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
  error?: string;
  onRetry?: () => void;
}

const RatingsList: React.FC<RatingsListProps> = ({
  ratings,
  loading,
  onLoadMore,
  hasMore = false,
  error,
  onRetry
}) => {
  const [expandedReviews, setExpandedReviews] = useState<Set<string>>(new Set());

  // Memoize unique ratings to prevent duplicate rendering
  const uniqueRatings = useMemo(() => {
    const seen = new Set<string>();
    return ratings.filter(rating => {
      if (!rating.id || seen.has(rating.id)) {
        console.warn('Duplicate or invalid rating found:', rating);
        return false;
      }
      seen.add(rating.id);
      return true;
    });
  }, [ratings]);

  // Clear expanded reviews when ratings change significantly
  useEffect(() => {
    const currentRatingIds = new Set(uniqueRatings.map(r => r.id));
    setExpandedReviews(prev => {
      const filtered = new Set<string>();
      prev.forEach(id => {
        if (currentRatingIds.has(id)) {
          filtered.add(id);
        }
      });
      return filtered;
    });
  }, [uniqueRatings]);

  const toggleReviewExpansion = (ratingId: string) => {
    setExpandedReviews(prev => {
      const newSet = new Set(prev);
      if (newSet.has(ratingId)) {
        newSet.delete(ratingId);
      } else {
        newSet.add(ratingId);
      }
      return newSet;
    });
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Recently';
    
    try {
      let date;
      if (timestamp.toDate) {
        date = timestamp.toDate();
      } else if (timestamp._seconds) {
        date = new Date(timestamp._seconds * 1000);
      } else if (timestamp.seconds) {
        date = new Date(timestamp.seconds * 1000);
      } else {
        date = new Date(timestamp);
      }
      
      return formatDistanceToNow(date, { addSuffix: true });
    } catch (error) {
      console.warn('Error formatting date:', error);
      return 'Recently';
    }
  };

  // Error state
  if (error) {
    return (
      <div className="text-center py-8">
        <AlertCircle className="w-12 h-12 text-red-300 mx-auto mb-3" />
        <p className="text-red-600 mb-2">Failed to load reviews</p>
        <p className="text-sm text-gray-500 mb-4">{error}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </button>
        )}
      </div>
    );
  }

  // Loading state
  if (loading && uniqueRatings.length === 0) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, index) => (
          <div key={`loading-${index}`} className="bg-gray-50 rounded-lg p-4 animate-pulse">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-300 rounded w-24 mb-1"></div>
                <div className="h-3 bg-gray-300 rounded w-16"></div>
              </div>
            </div>
            <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    );
  }

  // Empty state
  if (uniqueRatings.length === 0) {
    return (
      <div className="text-center py-8">
        <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500">No reviews yet</p>
        <p className="text-sm text-gray-400">Be the first to leave a review!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {uniqueRatings.map((rating) => {
        // Ensure we have a valid rating object
        if (!rating || !rating.id) {
          console.warn('Invalid rating object:', rating);
          return null;
        }

        const isExpanded = expandedReviews.has(rating.id);
        const shouldShowToggle = rating.review && rating.review.length > 150;
        const displayReview = shouldShowToggle && !isExpanded 
          ? (rating.review?.substring(0, 150) || '') + '...'
          : rating.review;

        // Create a unique key that's more resilient
        const uniqueKey = `${rating.id}-${rating.createdAt?.seconds || rating.createdAt?._seconds || 'unknown'}`;

        return (
          <div key={uniqueKey} className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              {rating.user?.photoURL ? (
                <img
                  src={rating.user.photoURL}
                  alt={rating.user.displayName || 'User'}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-600">
                    {(rating.user?.displayName || 'U').charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-gray-900">
                      {rating.user?.displayName || 'Anonymous User'}
                    </h4>
                    <div className="flex items-center space-x-2">
                      <StarRating rating={rating.rating || 0} readonly size="sm" />
                      <span className="text-xs text-gray-500">
                        {formatDate(rating.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
                
                {rating.review && (
                  <div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {displayReview}
                    </p>
                    {shouldShowToggle && (
                      <button
                        onClick={() => toggleReviewExpansion(rating.id)}
                        className="flex items-center text-xs text-gray-500 hover:text-gray-700 mt-2 transition-colors"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="w-3 h-3 mr-1" />
                            Show less
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-3 h-3 mr-1" />
                            Show more
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      }).filter(Boolean)} {/* Filter out any null results */}
      
      {hasMore && (
        <div className="text-center pt-4">
          <button
            onClick={onLoadMore}
            disabled={loading}
            className="px-6 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Load More Reviews'}
          </button>
        </div>
      )}
    </div>
  );
};

export default RatingsList;