// src/services/portfolioApi.ts
import { auth } from '../firebase';
import type { Portfolio, PortfolioData } from '../types';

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

      // Handle token expiration with retry
      if (response.status === 401 && errorData.code === 'TOKEN_EXPIRED') {
        const user = auth.currentUser;
        if (user) {
          const newToken = await user.getIdToken(true);
          const retryResponse = await fetch(`${API_BASE_URL}${url}`, {
            ...options,
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${newToken}`,
              ...options.headers,
            },
          });
          
          if (!retryResponse.ok) {
            const retryErrorText = await retryResponse.text();
            throw new Error(retryErrorText || 'API request failed after retry');
          }
          
          return retryResponse.json();
        }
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

export const portfolioApi = {
  // Get all portfolios (authenticated)
  getPortfolios: async (myPortfolios: boolean = false): Promise<Portfolio[]> => {
    const queryParam = myPortfolios ? '?myPortfolios=true' : '';
    return makeAuthenticatedRequest<Portfolio[]>(`/api/portfolios${queryParam}`);
  },

  // Get all portfolios (public, no auth required)
  getPublicPortfolios: async (filters?: { skill?: string; role?: string }): Promise<Portfolio[]> => {
    const queryParams = new URLSearchParams();
    if (filters?.skill) queryParams.append('skill', filters.skill);
    if (filters?.role) queryParams.append('role', filters.role);
    
    const queryString = queryParams.toString() ? `?${queryParams.toString()}` : '';
    return makePublicRequest<Portfolio[]>(`/api/public/portfolios${queryString}`);
  },

  // Create a new portfolio
  createPortfolio: async (portfolioData: PortfolioData): Promise<Portfolio> => {
    return makeAuthenticatedRequest<Portfolio>('/api/portfolios', {
      method: 'POST',
      body: JSON.stringify(portfolioData),
    });
  },

  getMyPortfolio: (): Promise<Portfolio> => {
    return makeAuthenticatedRequest<Portfolio>('/api/portfolios/my');
  },

  // Get a specific portfolio (authenticated)
  getPortfolio: async (id: string): Promise<Portfolio> => {
    return makeAuthenticatedRequest<Portfolio>(`/api/portfolios/${id}`);
  },

  // Get a specific portfolio (public, no auth required)
  getPublicPortfolio: async (id: string): Promise<Portfolio> => {
    return makePublicRequest<Portfolio>(`/api/public/portfolios/${id}`);
  },

  // Update a portfolio
  updatePortfolio: async (id: string, portfolioData: Partial<PortfolioData>): Promise<Portfolio> => {
    return makeAuthenticatedRequest<Portfolio>(`/api/portfolios/${id}`, {
      method: 'PUT',
      body: JSON.stringify(portfolioData),
    });
  },

  // Delete a portfolio
  deletePortfolio: async (id: string): Promise<{ message: string }> => {
    return makeAuthenticatedRequest<{ message: string }>(`/api/portfolios/${id}`, {
      method: 'DELETE',
    });
  },

  // Upload image
  uploadImage: async (file: File): Promise<{ url: string; filename: string }> => {
    const formData = new FormData();
    formData.append('image', file);

    const token = await getAuthToken();
    const response = await fetch(`${API_BASE_URL}/api/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Upload failed');
    }

    return response.json();
  },

  // Health check
  healthCheck: async (): Promise<{ status: string; message: string }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      return response.json();
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  },
  
  getAnalytics: (): Promise<{ userStats: { views: number, totalPortfolios: number } }> => {
    return makeAuthenticatedRequest('/api/analytics/stats');
  }
};