// services/ratingsApi.ts - Updated to use public endpoints where appropriate
import { auth } from '../firebase';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Helper function to get auth token
const getAuthToken = async (): Promise<string> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('User not authenticated');
  }
  
  try {
    await new Promise(resolve => setTimeout(resolve, 100));
    const token = await user.getIdToken();
    return token;
  } catch (error) {
    console.error('Error getting auth token:', error);
    throw new Error('Failed to get authentication token');
  }
};

// Helper function to make authenticated API calls
const makeAuthenticatedRequest = async <T = any>(
  url: string, 
  options: RequestInit = {}
): Promise<T> => {
  try {
    const token = await getAuthToken();
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorData: { message: string; code?: string };
      
      try {
        errorData = JSON.parse(errorText);
      } catch (parseError) {
        errorData = { message: errorText || 'Unknown error' };
      }

      throw new Error(errorData.message || `HTTP ${response.status}: ${errorText}`);
    }

    return response.json();
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
};

// Helper function for public API calls (no auth required)
const makePublicRequest = async <T = any>(
  url: string, 
  options: RequestInit = {}
): Promise<T> => {
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `HTTP ${response.status}`);
    }

    return response.json();
  } catch (error) {
    console.error('Public API request error:', error);
    throw error;
  }
};

export interface Rating {
  id: string;
  portfolioId: string;
  userId: string;
  rating: number;
  review?: string;
  createdAt: any;
  updatedAt: any;
  user: {
    displayName: string;
    photoURL?: string;
  };
}

export interface RatingResponse {
  message: string;
  rating: Rating;
}

export interface RatingsListResponse {
  ratings: Rating[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalRatings: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface UserRatingResponse {
  hasRated: boolean;
  rating: Rating | null;
}

export const ratingsApi = {
  // Add or update a rating (requires authentication)
  addRating: async (portfolioId: string, rating: number, review?: string): Promise<RatingResponse> => {
    return makeAuthenticatedRequest<RatingResponse>('/api/ratings', {
      method: 'POST',
      body: JSON.stringify({ portfolioId, rating, review }),
    });
  },

  // Get all ratings for a portfolio (public - no auth required)
  getPortfolioRatings: async (
    portfolioId: string, 
    options: {
      page?: number;
      limit?: number;
      sortBy?: 'createdAt' | 'rating';
      sortOrder?: 'asc' | 'desc';
    } = {}
  ): Promise<RatingsListResponse> => {
    const queryParams = new URLSearchParams();
    if (options.page) queryParams.append('page', options.page.toString());
    if (options.limit) queryParams.append('limit', options.limit.toString());
    if (options.sortBy) queryParams.append('sortBy', options.sortBy);
    if (options.sortOrder) queryParams.append('sortOrder', options.sortOrder);
    
    const queryString = queryParams.toString() ? `?${queryParams.toString()}` : '';
    
    // Use public endpoint for getting portfolio ratings
    return makePublicRequest<RatingsListResponse>(`/api/public/ratings/portfolio/${portfolioId}${queryString}`);
  },

  // Get current user's rating for a portfolio (requires authentication)
  getUserRating: async (portfolioId: string): Promise<UserRatingResponse> => {
    return makeAuthenticatedRequest<UserRatingResponse>(`/api/ratings/my/${portfolioId}`);
  },

  // Delete a rating (requires authentication)
  deleteRating: async (ratingId: string): Promise<{ message: string }> => {
    return makeAuthenticatedRequest<{ message: string }>(`/api/ratings/${ratingId}`, {
      method: 'DELETE',
    });
  },
};