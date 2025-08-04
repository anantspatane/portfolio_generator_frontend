// src/components/MyProfile.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Edit2, Eye, Trash2, Settings, User, Globe, BarChart3, MoreVertical } from 'lucide-react';
import { portfolioApi } from '../services/portfolioApi';
import type { Portfolio } from '../types';
import LoadingSpinner from './LoadingSpinner';
import ImageUpload from './ImageUpload';
import Toast from './Toast';

const MyProfile: React.FC = () => {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ views: 0, totalPortfolios: 0 });
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    fetchMyPortfolio();
    fetchStats();
  }, []);

  const fetchMyPortfolio = async () => {
    try {
      const data = await portfolioApi.getMyPortfolio();
      setPortfolio(data);
    } catch (error: any) {
      console.log('Portfolio fetch error:', error); // For debugging
      
      // Handle the case where no portfolio exists
      if (error.message && (
        error.message.includes('No portfolio found') || 
        error.message.includes('404') ||
        error.message.includes('hasPortfolio: false')
      )) {
        setPortfolio(null);
      } else {
        console.error('Unexpected error fetching portfolio:', error);
        // Optionally show a toast or alert for unexpected errors
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await portfolioApi.getAnalytics();
      setStats(data.userStats);
    } catch (error) {
      console.error('Error fetching stats:', error);
      // Set default stats if fetch fails
      setStats({ views: 0, totalPortfolios: 0 });
    }
  };

  const handleDeletePortfolio = async () => {
    if (!portfolio) return;

    try {
      await portfolioApi.deletePortfolio(portfolio.id);
      setPortfolio(null);
      setStats(prev => ({ ...prev, views: 0 }));
      setToast({ message: 'Portfolio deleted successfully!', type: 'success' });
      setShowDeleteConfirm(false);
    } catch (error) {
      console.error('Error deleting portfolio:', error);
      setToast({ message: 'Failed to delete portfolio!', type: 'error' });
      setShowDeleteConfirm(false);
    }
  };

  const handleProfileImageUpdate = (imageUrl: string) => {
    if (portfolio) {
      setPortfolio({
        ...portfolio,
        heroSection: {
          ...portfolio.heroSection,
          profileImage: imageUrl
        }
      });
    }
    setShowImageUpload(false);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-700 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 text-white">
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="relative flex-shrink-0">
                {portfolio?.heroSection.profileImage ? (
                  <img
                    src={portfolio.heroSection.profileImage}
                    alt="Profile"
                    className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full object-cover border-4 border-white/20"
                  />
                ) : (
                  <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full bg-white/20 flex items-center justify-center">
                    <User className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white/60" />
                  </div>
                )}
                {portfolio && (
                  <button
                    onClick={() => setShowImageUpload(true)}
                    className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 bg-white text-gray-900 p-1.5 sm:p-2 rounded-full hover:bg-gray-100 transition-colors shadow-lg"
                  >
                    <Camera className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 truncate">
                  {portfolio?.heroSection.name || 'Your Portfolio'}
                </h1>
                <p className="text-white/80 text-sm sm:text-base lg:text-lg mb-1">
                  {portfolio?.heroSection.title || 'Create your professional portfolio'}
                </p>
                <p className="text-white/60 text-xs sm:text-sm line-clamp-2">
                  {portfolio?.heroSection.tagline || 'Showcase your work and skills to the world'}
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 p-4 sm:p-6 lg:p-8 border-b border-gray-100">
            <div className="text-center">
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-blue-100 rounded-lg mx-auto mb-2 sm:mb-3">
                <Eye className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-blue-600" />
              </div>
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">{stats.views || 0}</div>
              <div className="text-xs sm:text-sm text-gray-600">Portfolio Views</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-green-100 rounded-lg mx-auto mb-2 sm:mb-3">
                <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-green-600" />
              </div>
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">{portfolio ? 1 : 0}</div>
              <div className="text-xs sm:text-sm text-gray-600">Portfolio Created</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-purple-100 rounded-lg mx-auto mb-2 sm:mb-3">
                <Globe className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-purple-600" />
              </div>
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">{stats.totalPortfolios || 0}</div>
              <div className="text-xs sm:text-sm text-gray-600">Total Portfolios</div>
            </div>
          </div>

          {/* Actions */}
          <div className="p-4 sm:p-6 lg:p-8">
            {portfolio ? (
              <div className="space-y-4 sm:space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Your Portfolio</h2>
                  
                  {/* Desktop Actions */}
                  <div className="hidden sm:flex space-x-3">
                    <button
                      onClick={() => navigate(`/portfolio/${portfolio.id}`)}
                      className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View</span>
                    </button>
                    <button
                      onClick={() => navigate(`/edit/${portfolio.id}`)}
                      className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
                    >
                      <Edit2 className="w-4 h-4" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirm(true)}
                      className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete</span>
                    </button>
                  </div>

                  {/* Mobile Actions Menu */}
                  <div className="sm:hidden relative">
                    <button
                      onClick={() => setShowMobileMenu(!showMobileMenu)}
                      className="flex items-center justify-center w-10 h-10 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                    >
                      <MoreVertical className="w-5 h-5" />
                    </button>
                    
                    {showMobileMenu && (
                      <div className="absolute right-0 top-12 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                        <button
                          onClick={() => {
                            navigate(`/portfolio/${portfolio.id}`);
                            setShowMobileMenu(false);
                          }}
                          className="flex items-center space-x-2 w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          <span>View Portfolio</span>
                        </button>
                        <button
                          onClick={() => {
                            navigate(`/edit/${portfolio.id}`);
                            setShowMobileMenu(false);
                          }}
                          className="flex items-center space-x-2 w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                          <span>Edit Portfolio</span>
                        </button>
                        <button
                          onClick={() => {
                          setShowDeleteConfirm(true);
                          setShowMobileMenu(false);
                        }}
                          className="flex items-center space-x-2 w-full px-4 py-3 text-left text-red-600 hover:bg-gray-50 transition-colors border-t border-gray-100"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Delete Portfolio</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Mobile Action Buttons (Alternative approach) */}
                <div className="sm:hidden grid grid-cols-3 gap-2">
                  <button
                    onClick={() => navigate(`/portfolio/${portfolio.id}`)}
                    className="flex flex-col items-center space-y-1 px-3 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                  >
                    <Eye className="w-5 h-5" />
                    <span className="text-xs">View</span>
                  </button>
                  <button
                    onClick={() => navigate(`/edit/${portfolio.id}`)}
                    className="flex flex-col items-center space-y-1 px-3 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    <Edit2 className="w-5 h-5" />
                    <span className="text-xs">Edit</span>
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="flex flex-col items-center space-y-1 px-3 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                    <span className="text-xs">Delete</span>
                  </button>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-3">Portfolio Details</h3>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex flex-col sm:flex-row sm:items-center">
                          <span className="font-medium mb-1 sm:mb-0 sm:mr-2">Template:</span> 
                          <span className="text-gray-800">{portfolio.templateId}</span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center">
                          <span className="font-medium mb-1 sm:mb-0 sm:mr-2">Created:</span> 
                          <span className="text-gray-800">
                            {portfolio.createdAt?._seconds 
                              ? new Date(portfolio.createdAt._seconds * 1000).toLocaleDateString()
                              : 'Unknown'
                            }
                          </span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center">
                          <span className="font-medium mb-1 sm:mb-0 sm:mr-2">Last Updated:</span> 
                          <span className="text-gray-800">
                            {portfolio.updatedAt?._seconds 
                              ? new Date(portfolio.updatedAt._seconds * 1000).toLocaleDateString()
                              : 'Unknown'
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-900 mb-3">Skills & Services</h3>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex flex-col sm:flex-row sm:items-center">
                          <span className="font-medium mb-1 sm:mb-0 sm:mr-2">Skills:</span> 
                          <span className="text-gray-800">{portfolio.skills?.length || 0}</span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center">
                          <span className="font-medium mb-1 sm:mb-0 sm:mr-2">Services:</span> 
                          <span className="text-gray-800">{portfolio.services?.length || 0}</span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center">
                          <span className="font-medium mb-1 sm:mb-0 sm:mr-2">Projects:</span> 
                          <span className="text-gray-800">{portfolio.portfolio?.length || 0}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {portfolio.skills && portfolio.skills.length > 0 && (
                    <div className="mt-4 sm:mt-6">
                      <h4 className="font-medium text-gray-900 mb-3">Your Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {portfolio.skills.slice(0, 10).map((skill, index) => (
                          <span key={index} className="px-2 sm:px-3 py-1 bg-white text-gray-700 rounded-full text-xs sm:text-sm border border-gray-200">
                            {skill}
                          </span>
                        ))}
                        {portfolio.skills.length > 10 && (
                          <span className="px-2 sm:px-3 py-1 bg-gray-200 text-gray-500 rounded-full text-xs sm:text-sm">
                            +{portfolio.skills.length - 10} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 sm:py-12">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <Settings className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
                </div>
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  No Portfolio Created Yet
                </h2>
                <p className="text-gray-600 mb-6 max-w-md mx-auto text-sm sm:text-base px-4">
                  Create your professional portfolio to showcase your skills, projects, and experience to potential clients and employers.
                </p>
                <button
                  onClick={() => navigate('/templates')}
                  className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium transition-colors text-sm sm:text-base"
                >
                  Create Your Portfolio
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image Upload Modal */}
      {showImageUpload && portfolio && (
        <ImageUpload
          currentImage={portfolio.heroSection.profileImage}
          onUpload={handleProfileImageUpdate}
          onClose={() => setShowImageUpload(false)}
          title="Update Profile Picture"
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Click outside handler for mobile menu */}
      {showMobileMenu && (
        <div 
          className="fixed inset-0 z-5" 
          onClick={() => setShowMobileMenu(false)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full mx-4 shadow-2xl">
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 sm:w-8 sm:h-8 text-red-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                Delete Portfolio?
              </h3>
              <p className="text-gray-600 mb-6 text-sm sm:text-base">
                This action cannot be undone. Your portfolio, including all projects, skills, and content will be permanently deleted.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeletePortfolio}
                  className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors text-sm sm:text-base"
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyProfile;