// src/components/PortfolioEditor.tsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Camera, Plus, Trash2, Eye } from 'lucide-react';
import { portfolioApi } from '../services/portfolioApi';
import type { Portfolio, PortfolioData } from '../types';
import LoadingSpinner from './LoadingSpinner';
import ImageUpload from './ImageUpload';
import Toast from './Toast';

const PortfolioEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showImageUpload, setShowImageUpload] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    if (id) {
      fetchPortfolio();
    }
  }, [id]);

  const fetchPortfolio = async () => {
    if (!id) return;
    
    try {
      const data = await portfolioApi.getPortfolio(id);
      if (!data.isOwnPortfolio) {
        setToast({ message: 'You can only edit your own portfolio', type: 'error' });
        navigate('/profile');
        return;
      }
      setPortfolio(data);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
      setToast({ message: 'Failed to load portfolio', type: 'error' });
      navigate('/profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!portfolio || !id) return;

    setSaving(true);
    try {
      const updateData: Partial<PortfolioData> = {
        heroSection: portfolio.heroSection,
        aboutMe: portfolio.aboutMe,
        skills: portfolio.skills,
        services: portfolio.services,
        portfolio: portfolio.portfolio,
        testimonials: portfolio.testimonials,
        blog: portfolio.blog,
        contact: portfolio.contact
      };

      await portfolioApi.updatePortfolio(id, updateData);
      setToast({ message: 'Portfolio updated successfully!', type: 'success' });
      setTimeout(() => {
        navigate('/profile');
      }, 1000); // 2 second delay
    } catch (error) {
      console.error('Error updating portfolio:', error);
      setToast({ message: 'Failed to update portfolio', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = (field: string, imageUrl: string) => {
    if (!portfolio) return;

    const updatedPortfolio = { ...portfolio };
    
    if (field === 'profileImage') {
      updatedPortfolio.heroSection.profileImage = imageUrl;
    } else if (field.startsWith('project-')) {
      const projectIndex = parseInt(field.split('-')[1]);
      if (updatedPortfolio.portfolio[projectIndex]) {
        updatedPortfolio.portfolio[projectIndex].image = imageUrl;
      }
    }
    
    setPortfolio(updatedPortfolio);
    setShowImageUpload(null);
  };

  const addProject = () => {
    if (!portfolio) return;
    
    const newProject = {
      title: 'New Project',
      image: '',
      description: 'Project description...'
    };
    
    setPortfolio({
      ...portfolio,
      portfolio: [...portfolio.portfolio, newProject]
    });
  };

  const removeProject = (index: number) => {
    if (!portfolio) return;
    
    const updatedProjects = portfolio.portfolio.filter((_, i) => i !== index);
    setPortfolio({
      ...portfolio,
      portfolio: updatedProjects
    });
  };

  const addService = () => {
    if (!portfolio) return;
    
    const newService = {
      title: 'New Service',
      description: 'Service description...'
    };
    
    setPortfolio({
      ...portfolio,
      services: [...portfolio.services, newService]
    });
  };

  const removeService = (index: number) => {
    if (!portfolio) return;
    
    const updatedServices = portfolio.services.filter((_, i) => i !== index);
    setPortfolio({
      ...portfolio,
      services: updatedServices
    });
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Portfolio Not Found</h1>
          <button
            onClick={() => navigate('/profile')}
            className="w-full sm:w-auto bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Back to Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Header */}
        <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <button
                onClick={() => navigate('/profile')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 truncate">Edit Portfolio</h1>
                <p className="text-sm sm:text-base text-gray-600 hidden sm:block">Update your portfolio information</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <button
                onClick={() => navigate(`/portfolio/${portfolio.id}`)}
                className="flex items-center justify-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm sm:text-base"
              >
                <Eye className="w-4 h-4" />
                <span>Preview</span>
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center justify-center space-x-2 px-6 py-2 bg-gray-900 hover:bg-gray-800 disabled:bg-gray-400 text-white rounded-lg transition-colors text-sm sm:text-base"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Hero Section */}
          <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">Hero Section</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={portfolio.heroSection.name}
                    onChange={(e) => setPortfolio({
                      ...portfolio,
                      heroSection: { ...portfolio.heroSection, name: e.target.value }
                    })}
                    className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm sm:text-base"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Professional Title
                  </label>
                  <input
                    type="text"
                    value={portfolio.heroSection.title}
                    onChange={(e) => setPortfolio({
                      ...portfolio,
                      heroSection: { ...portfolio.heroSection, title: e.target.value }
                    })}
                    className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm sm:text-base"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tagline
                  </label>
                  <textarea
                    value={portfolio.heroSection.tagline}
                    onChange={(e) => setPortfolio({
                      ...portfolio,
                      heroSection: { ...portfolio.heroSection, tagline: e.target.value }
                    })}
                    rows={3}
                    className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm sm:text-base resize-none"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile Image
                </label>
                <div className="relative">
                  {portfolio.heroSection.profileImage ? (
                    <img
                      src={portfolio.heroSection.profileImage}
                      alt="Profile"
                      className="w-full h-40 sm:h-48 lg:h-56 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-full h-40 sm:h-48 lg:h-56 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Camera className="w-8 sm:w-12 h-8 sm:h-12 text-gray-400" />
                    </div>
                  )}
                  <button
                    onClick={() => setShowImageUpload('profileImage')}
                    className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-2 rounded-lg hover:bg-white transition-colors"
                  >
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* About Me */}
          <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">About Me</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bio
                </label>
                <textarea
                  value={portfolio.aboutMe.bio}
                  onChange={(e) => setPortfolio({
                    ...portfolio,
                    aboutMe: { ...portfolio.aboutMe, bio: e.target.value }
                  })}
                  rows={4}
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm sm:text-base resize-none"
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={portfolio.aboutMe.email}
                    onChange={(e) => setPortfolio({
                      ...portfolio,
                      aboutMe: { ...portfolio.aboutMe, email: e.target.value }
                    })}
                    className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm sm:text-base"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={portfolio.aboutMe.phone}
                    onChange={(e) => setPortfolio({
                      ...portfolio,
                      aboutMe: { ...portfolio.aboutMe, phone: e.target.value }
                    })}
                    className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm sm:text-base"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">Skills</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Skills (comma-separated)
              </label>
              <textarea
                value={portfolio.skills.join(', ')}
                onChange={(e) => setPortfolio({
                  ...portfolio,
                  skills: e.target.value.split(',').map(skill => skill.trim()).filter(skill => skill)
                })}
                rows={3}
                placeholder="React, TypeScript, Node.js, Python..."
                className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm sm:text-base resize-none"
              />
            </div>
            
            {portfolio.skills.length > 0 && (
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Preview:</p>
                <div className="flex flex-wrap gap-2">
                  {portfolio.skills.map((skill, index) => (
                    <span key={index} className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs sm:text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Services */}
          <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Services</h2>
              <button
                onClick={addService}
                className="flex items-center justify-center space-x-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-colors text-sm sm:text-base w-full sm:w-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add Service</span>
              </button>
            </div>

            <div className="space-y-4">
              {portfolio.services.map((service, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-3 sm:p-4">
                  <div className="flex flex-col space-y-3">
                    <div className="flex items-start justify-between space-x-3">
                      <input
                        type="text"
                        value={service.title}
                        onChange={(e) => {
                          const updatedServices = [...portfolio.services];
                          updatedServices[index].title = e.target.value;
                          setPortfolio({ ...portfolio, services: updatedServices });
                        }}
                        placeholder="Service Title"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 text-sm sm:text-base"
                      />
                      <button
                        onClick={() => removeService(index)}
                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <textarea
                      value={service.description}
                      onChange={(e) => {
                        const updatedServices = [...portfolio.services];
                        updatedServices[index].description = e.target.value;
                        setPortfolio({ ...portfolio, services: updatedServices });
                      }}
                      placeholder="Service Description"
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 text-sm sm:text-base resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio Projects */}
          <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Portfolio Projects</h2>
              <button
                onClick={addProject}
                className="flex items-center justify-center space-x-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-colors text-sm sm:text-base w-full sm:w-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {portfolio.portfolio.map((project, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-3 sm:p-4">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* Project Image */}
                    <div className="lg:col-span-1">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Image
                      </label>
                      <div className="relative">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-32 sm:h-40 object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-full h-32 sm:h-40 bg-gray-200 rounded-lg flex items-center justify-center">
                            <Camera className="w-6 sm:w-8 h-6 sm:h-8 text-gray-400" />
                          </div>
                        )}
                        <button
                          onClick={() => setShowImageUpload(`project-${index}`)}
                          className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-2 rounded-lg hover:bg-white transition-colors"
                        >
                          <Camera className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    {/* Project Details */}
                    <div className="lg:col-span-2 space-y-3">
                      <div className="flex items-start space-x-3">
                        <input
                          type="text"
                          value={project.title}
                          onChange={(e) => {
                            const updatedProjects = [...portfolio.portfolio];
                            updatedProjects[index].title = e.target.value;
                            setPortfolio({ ...portfolio, portfolio: updatedProjects });
                          }}
                          placeholder="Project Title"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 text-sm sm:text-base"
                        />
                        <button
                          onClick={() => removeProject(index)}
                          className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors flex-shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <textarea
                        value={project.description}
                        onChange={(e) => {
                          const updatedProjects = [...portfolio.portfolio];
                          updatedProjects[index].description = e.target.value;
                          setPortfolio({ ...portfolio, portfolio: updatedProjects });
                        }}
                        placeholder="Project Description"
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 text-sm sm:text-base resize-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Image Upload Modal */}
        {showImageUpload && (
          <ImageUpload
            currentImage={
              showImageUpload === 'profileImage'
                ? portfolio.heroSection.profileImage
                : portfolio.portfolio[parseInt(showImageUpload.split('-')[1])]?.image
            }
            onUpload={(imageUrl) => handleImageUpload(showImageUpload, imageUrl)}
            onClose={() => setShowImageUpload(null)}
            title={
              showImageUpload === 'profileImage'
                ? 'Update Profile Picture'
                : 'Update Project Image'
            }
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
      </div>
    </div>
  );
};

export default PortfolioEditor;