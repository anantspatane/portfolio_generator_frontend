// PortfolioPage.tsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth } from '../firebase';
import { portfolioApi } from '../services/portfolioApi'; // Fixed: removed 'type' import
import { ratingsApi } from '../services/ratingsApi';
import type { Rating } from '../services/ratingsApi';
import type { Portfolio } from '../types';
import ModernTemplate from './templates/ModernTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import RatingModal from './RatingModal';
import LoadingSpinner from './LoadingSpinner';

const PortfolioPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [userRating, setUserRating] = useState<Rating | null>(null);
  const [hasUserRated, setHasUserRated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [ratingsLoading, setRatingsLoading] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [ratingModalLoading, setRatingModalLoading] = useState(false);
  const [ratingsPage, setRatingsPage] = useState(1);
  const [hasMoreRatings, setHasMoreRatings] = useState(false);
  const [error, setError] = useState<string>('');
  const [ratingsError, setRatingsError] = useState<string>('');
  const [pageVisible, setPageVisible] = useState(false);

  // Scroll to top when component mounts or ID changes
  useEffect(() => {
    // Immediate scroll to top
    window.scrollTo(0, 0);
    
    // Also ensure smooth scroll to top after a brief delay
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }, 100);

    return () => clearTimeout(timer);
  }, [id]);

  // Handle page visibility animation
  useEffect(() => {
    if (!loading && !authLoading) {
      // Small delay to ensure content is ready
      const timer = setTimeout(() => {
        setPageVisible(true);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [loading, authLoading]);

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (id) {
      fetchPortfolio(id);
      fetchRatings();
      if (user) {
        fetchUserRating();
      }
    }
  }, [id, user]);

  const fetchPortfolio = async (portfolioId: string) => {
    try {
      const data = await portfolioApi.getPublicPortfolio(portfolioId);
      setPortfolio(data);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
      setError('Portfolio not found');
    } finally {
      setLoading(false);
    }
  };

  // Helper function to remove duplicates from ratings array
  const removeDuplicateRatings = (ratingsArray: Rating[]): Rating[] => {
    const seen = new Set<string>();
    return ratingsArray.filter(rating => {
      if (seen.has(rating.id)) {
        return false;
      }
      seen.add(rating.id);
      return true;
    });
  };

  const fetchRatings = async (page = 1, reset = false) => {
    try {
      setRatingsLoading(true);
      setRatingsError(''); // Clear previous errors
      
      const response = await ratingsApi.getPortfolioRatings(id!, {
        page,
        limit: 10,
        sortBy: 'createdAt',
        sortOrder: 'desc'
      });
      
      if (reset) {
        // Reset: replace all ratings with new ones
        setRatings(removeDuplicateRatings(response.ratings));
      } else {
        // Append: merge new ratings with existing ones, removing duplicates
        setRatings(prevRatings => {
          const allRatings = [...prevRatings, ...response.ratings];
          return removeDuplicateRatings(allRatings);
        });
      }
      
      setHasMoreRatings(response.pagination.hasNext);
      setRatingsPage(page);
    } catch (error) {
      console.error('Error fetching ratings:', error);
      
      // Handle specific error types
      if (error instanceof Error) {
        if (error.message.includes('index')) {
          setRatingsError('Ratings are temporarily unavailable. Please try again later.');
        } else if (error.message.includes('FAILED_PRECONDITION')) {
          setRatingsError('Ratings service is being updated. Please try again in a few minutes.');
        } else {
          setRatingsError('Failed to load ratings. Please try again.');
        }
      } else {
        setRatingsError('An unexpected error occurred while loading ratings.');
      }
      
      // Set empty state for ratings to prevent infinite loading
      if (reset) {
        setRatings([]);
        setHasMoreRatings(false);
      }
    } finally {
      setRatingsLoading(false);
    }
  };

  const fetchUserRating = async () => {
    try {
      const response = await ratingsApi.getUserRating(id!);
      setHasUserRated(response.hasRated);
      setUserRating(response.rating);
    } catch (error) {
      console.error('Error fetching user rating:', error);
      // Don't show error to user for this - it's not critical
    }
  };

  const handleRatingSubmit = async (rating: number, review: string) => {
    try {
      setRatingModalLoading(true);
      const response = await ratingsApi.addRating(id!, rating, review);
      
      // Update user rating state
      setUserRating(response.rating);
      setHasUserRated(true);
      
      // Refresh portfolio data to get updated rating statistics
      await fetchPortfolio(id!);
      
      // Refresh ratings list and reset pagination
      setRatingsPage(1);
      await fetchRatings(1, true);
      
    } catch (error) {
      console.error('Error submitting rating:', error);
      throw error;
    } finally {
      setRatingModalLoading(false);
    }
  };

  const handleLoadMoreRatings = () => {
    if (!ratingsLoading && hasMoreRatings) {
      fetchRatings(ratingsPage + 1);
    }
  };

  const handleRetryRatings = () => {
    setRatingsError('');
    setRatingsPage(1);
    fetchRatings(1, true);
  };

  // Enhanced loading spinner with page transition
  if (loading || authLoading) {
    return (
      <div className="min-h-screen bg-white">
        {/* Loading overlay with fade effect */}
        <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
          <div className="text-center">
            <LoadingSpinner />
            <p className="mt-4 text-gray-600 animate-pulse">Loading portfolio...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center animate-fadeIn">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Portfolio Not Found</h2>
          <p className="text-gray-600">The portfolio you're looking for doesn't exist.</p>
          <button 
            onClick={() => window.history.back()}
            className="mt-4 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const isOwnPortfolio = user?.uid === portfolio.userId;

  // Fixed: removed portfolio from ratingProps to avoid duplication
  const ratingProps = {
    user,
    isOwnPortfolio,
    ratings,
    userRating,
    hasUserRated,
    ratingsLoading,
    hasMoreRatings,
    showRatingModal,
    setShowRatingModal,
    handleRatingSubmit,
    handleLoadMoreRatings,
    ratingModalLoading,
    ratingsError,
    onRetryRatings: handleRetryRatings
  };

  const renderTemplate = () => {
    switch (portfolio.templateId) {
      case 'modern':
        return <ModernTemplate portfolio={portfolio} {...ratingProps} />;
      case 'creative':
        return <CreativeTemplate portfolio={portfolio} {...ratingProps} />;
      default:
        return <ModernTemplate portfolio={portfolio} {...ratingProps} />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Page content wrapper with fade-in animation */}
      <div 
        className={`transition-all duration-700 ease-out ${
          pageVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-4'
        }`}
      >
        {renderTemplate()}
      </div>
      
      {/* Rating Modal - Fixed: removed loading prop if not supported */}
      <RatingModal
        isOpen={showRatingModal}
        onClose={() => setShowRatingModal(false)}
        onSubmit={handleRatingSubmit}
        portfolioOwnerName={portfolio.heroSection.name}
        existingRating={userRating ? {
          rating: userRating.rating,
          review: userRating.review
        } : null}
      />

      {/* Custom CSS for animations - Fixed: removed jsx prop */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
};

export default PortfolioPage;