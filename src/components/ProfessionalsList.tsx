// Updated ProfessionalsList.tsx

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { portfolioApi } from '../services/portfolioApi';
import type { Portfolio } from '../types';
import { Search, Filter, Eye, MapPin, Loader2, X, ChevronDown } from 'lucide-react';
import StarRating from './StarRating';

const PORTFOLIOS_PER_PAGE = 12;

const ProfessionalsList: React.FC = () => {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [displayedPortfolios, setDisplayedPortfolios] = useState<Portfolio[]>([]);
  const [filteredPortfolios, setFilteredPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [skillsDropdownOpen, setSkillsDropdownOpen] = useState(false);
  const [rolesDropdownOpen, setRolesDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [navigating, setNavigating] = useState<string | null>(null);
  const navigate = useNavigate();
  const observer = useRef<IntersectionObserver | null>(null);
  const skillsDropdownRef = useRef<HTMLDivElement>(null);
  const rolesDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchPortfolios();
  }, []);

  useEffect(() => {
    filterPortfolios();
    setCurrentPage(1);
  }, [portfolios, searchTerm, selectedSkills, selectedRoles]);

  useEffect(() => {
    updateDisplayedPortfolios();
  }, [filteredPortfolios, currentPage]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (skillsDropdownRef.current && !skillsDropdownRef.current.contains(event.target as Node)) {
        setSkillsDropdownOpen(false);
      }
      if (rolesDropdownRef.current && !rolesDropdownRef.current.contains(event.target as Node)) {
        setRolesDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchPortfolios = async () => {
    try {
      const data = await portfolioApi.getPublicPortfolios();
      setPortfolios(data);
    } catch (error) {
      console.error('Error fetching portfolios:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterPortfolios = () => {
    let filtered = portfolios;

    if (searchTerm) {
      filtered = filtered.filter(portfolio => 
        portfolio.heroSection.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        portfolio.heroSection.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        portfolio.aboutMe.bio.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSkills.length > 0) {
      filtered = filtered.filter(portfolio => 
        selectedSkills.some(selectedSkill =>
          portfolio.skills.some(skill => 
            skill.toLowerCase().includes(selectedSkill.toLowerCase())
          )
        )
      );
    }

    if (selectedRoles.length > 0) {
      filtered = filtered.filter(portfolio => 
        selectedRoles.some(selectedRole =>
          portfolio.heroSection.title.toLowerCase().includes(selectedRole.toLowerCase())
        )
      );
    }

    setFilteredPortfolios(filtered);
  };

  const updateDisplayedPortfolios = () => {
    const startIndex = 0;
    const endIndex = currentPage * PORTFOLIOS_PER_PAGE;
    const newDisplayed = filteredPortfolios.slice(startIndex, endIndex);
    
    setDisplayedPortfolios(newDisplayed);
    setHasMore(endIndex < filteredPortfolios.length);
  };

  const loadMore = useCallback(() => {
    if (loadingMore || !hasMore) return;
    
    setLoadingMore(true);
    
    // Simulate network delay for better UX
    setTimeout(() => {
      setCurrentPage(prev => prev + 1);
      setLoadingMore(false);
    }, 500);
  }, [loadingMore, hasMore]);

  const lastPortfolioElementRef = useCallback((node: HTMLDivElement) => {
    if (loading || loadingMore) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMore();
      }
    }, {
      threshold: 0.1,
      rootMargin: '100px'
    });
    
    if (node) observer.current.observe(node);
  }, [loading, loadingMore, hasMore, loadMore]);

  const getUniqueSkills = () => {
    const allSkills = portfolios.flatMap(p => p.skills);
    return [...new Set(allSkills)].sort();
  };

  const getUniqueRoles = () => {
    const allRoles = portfolios.map(p => p.heroSection.title);
    return [...new Set(allRoles)].sort();
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const toggleRole = (role: string) => {
    setSelectedRoles(prev => 
      prev.includes(role) 
        ? prev.filter(r => r !== role)
        : [...prev, role]
    );
  };

  const clearAllFilters = () => {
    setSelectedSkills([]);
    setSelectedRoles([]);
    setSearchTerm('');
  };

  // Enhanced navigation with loading state and smooth transition
  const handlePortfolioNavigation = async (portfolioId: string) => {
    setNavigating(portfolioId);
    
    // Add a small delay for visual feedback
    setTimeout(() => {
      navigate(`/portfolio/${portfolioId}`);
    }, 200);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="h-12 bg-gray-200 rounded-xl"></div>
                <div className="h-12 bg-gray-200 rounded-xl"></div>
                <div className="h-12 bg-gray-200 rounded-xl"></div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-5 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    </div>
                  </div>
                  <div className="h-16 bg-gray-200 rounded mb-4"></div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <div className="h-6 bg-gray-200 rounded-full w-16"></div>
                    <div className="h-6 bg-gray-200 rounded-full w-20"></div>
                    <div className="h-6 bg-gray-200 rounded-full w-14"></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                    <div className="h-10 bg-gray-200 rounded-xl w-32"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Meet Our Professionals
        </h1>
        <p className="text-lg text-gray-600">
          Discover talented professionals and their amazing portfolios
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8 shadow-sm">
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search professionals..."
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
            />
          </div>

          {/* Skills Multi-Select */}
          <div className="relative" ref={skillsDropdownRef}>
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
            <button
              onClick={() => setSkillsDropdownOpen(!skillsDropdownOpen)}
              className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-left flex items-center justify-between transition-all"
            >
              <span className="truncate">
                {selectedSkills.length === 0 
                  ? 'Select Skills' 
                  : `${selectedSkills.length} skill${selectedSkills.length > 1 ? 's' : ''} selected`
                }
              </span>
              <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${skillsDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {skillsDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 max-h-60 overflow-y-auto animate-slideDown">
                {getUniqueSkills().map(skill => (
                  <label key={skill} className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="mr-3 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                    />
                    <span className="text-sm text-gray-700">{skill}</span>
                  </label>
                ))}
                {getUniqueSkills().length === 0 && (
                  <div className="px-4 py-3 text-sm text-gray-500">No skills available</div>
                )}
              </div>
            )}
          </div>

          {/* Roles Multi-Select */}
          <div className="relative" ref={rolesDropdownRef}>
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
            <button
              onClick={() => setRolesDropdownOpen(!rolesDropdownOpen)}
              className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-left flex items-center justify-between transition-all"
            >
              <span className="truncate">
                {selectedRoles.length === 0 
                  ? 'Select Roles' 
                  : `${selectedRoles.length} role${selectedRoles.length > 1 ? 's' : ''} selected`
                }
              </span>
              <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${rolesDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {rolesDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 max-h-60 overflow-y-auto animate-slideDown">
                {getUniqueRoles().map(role => (
                  <label key={role} className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={selectedRoles.includes(role)}
                      onChange={() => toggleRole(role)}
                      className="mr-3 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                    />
                    <span className="text-sm text-gray-700">{role}</span>
                  </label>
                ))}
                {getUniqueRoles().length === 0 && (
                  <div className="px-4 py-3 text-sm text-gray-500">No roles available</div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Active Filters Display */}
        {(selectedSkills.length > 0 || selectedRoles.length > 0) && (
          <div className="flex flex-wrap items-center gap-2 animate-fadeIn">
            <span className="text-sm text-gray-600 font-medium">Active filters:</span>
            
            {selectedSkills.map(skill => (
              <span
                key={`skill-${skill}`}
                className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full animate-scaleIn"
              >
                {skill}
                <button
                  onClick={() => toggleSkill(skill)}
                  className="ml-2 hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            
            {selectedRoles.map(role => (
              <span
                key={`role-${role}`}
                className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full animate-scaleIn"
              >
                {role}
                <button
                  onClick={() => toggleRole(role)}
                  className="ml-2 hover:bg-green-200 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            
            <button
              onClick={clearAllFilters}
              className="text-sm text-gray-500 hover:text-gray-700 underline ml-2 transition-colors"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Professionals Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedPortfolios.map((portfolio, index) => (
          <div 
            key={portfolio.id} 
            ref={index === displayedPortfolios.length - 1 ? lastPortfolioElementRef : null}
            className={`bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group flex flex-col h-full transform hover:-translate-y-1 ${
              navigating === portfolio.id ? 'scale-95 opacity-75' : ''
            }`}
            style={{ 
              animationDelay: `${index * 100}ms`,
              animation: 'fadeInUp 0.6s ease-out forwards'
            }}
          >
            <div className="p-6 flex flex-col h-full">
              <div className="flex items-center space-x-4 mb-4">
                {portfolio.heroSection.profileImage ? (
                  <img
                    src={portfolio.heroSection.profileImage}
                    alt={portfolio.heroSection.name}
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0 ring-2 ring-gray-100"
                  />
                ) : (
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-semibold text-gray-600">
                      {portfolio.heroSection.name.charAt(0)}
                    </span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1 truncate">
                    {portfolio.heroSection.name}
                  </h3>
                  <p className="text-gray-600 font-medium truncate">
                    {portfolio.heroSection.title}
                  </p>
                  {portfolio.aboutMe.location && (
                    <div className="flex items-center text-gray-500 text-sm mt-1">
                      <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                      <span className="truncate">{portfolio.aboutMe.location}</span>
                    </div>
                  )}
                </div>
              </div>

              {portfolio.heroSection.tagline && (
                <p className="text-gray-600 mb-4 line-clamp-2 text-sm">
                  {portfolio.heroSection.tagline}
                </p>
              )}

              <div className="mb-4 flex-grow">
                <p className="text-gray-700 text-sm line-clamp-3">
                  {portfolio.aboutMe.bio}
                </p>
              </div>

              {portfolio.skills.length > 0 && (
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {portfolio.skills.slice(0, 4).map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium rounded-full transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                    {portfolio.skills.length > 4 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                        +{portfolio.skills.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Fixed bottom section with actual ratings */}
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center text-gray-500 text-sm">
                  {portfolio.averageRating && portfolio.totalRatings ? (
                    <>
                      <StarRating rating={portfolio.averageRating} readonly size="sm" />
                      <span className="ml-2">
                        {portfolio.averageRating.toFixed(1)} 
                      </span>
                    </>
                  ) : (
                    <span className="text-gray-400 text-sm">No reviews yet</span>
                  )}
                </div>

                <button
                  onClick={() => handlePortfolioNavigation(portfolio.id)}
                  disabled={navigating === portfolio.id}
                  className={`flex items-center space-x-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium transition-all group-hover:scale-105 whitespace-nowrap ${
                    navigating === portfolio.id 
                      ? 'opacity-75 cursor-not-allowed' 
                      : 'hover:shadow-lg transform hover:-translate-y-0.5'
                  }`}
                >
                  {navigating === portfolio.id ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Loading...</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4" />
                      <span>View Portfolio</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Loading More Indicator */}
      {loadingMore && (
        <div className="flex justify-center items-center py-8 animate-fadeIn">
          <Loader2 className="w-8 h-8 animate-spin text-gray-400 mr-3" />
          <span className="text-gray-600">Loading more professionals...</span>
        </div>
      )}

      {/* No Results */}
      {filteredPortfolios.length === 0 && (
        <div className="text-center py-16 animate-fadeIn">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">No professionals found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
          {(selectedSkills.length > 0 || selectedRoles.length > 0 || searchTerm) && (
            <button
              onClick={clearAllFilters}
              className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              Clear All Filters
            </button>
          )}
        </div>
      )}

      {/* End of Results */}
      {!hasMore && displayedPortfolios.length > 0 && (
        <div className="text-center py-8 animate-fadeIn">
          <p className="text-gray-500">That's all! You've seen all {filteredPortfolios.length} professionals.</p>
        </div>
      )}

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
        
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default ProfessionalsList;