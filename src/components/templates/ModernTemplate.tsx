// ModernTemplate.tsx
import React from 'react';
import type { Portfolio } from '../../types';
import type { Rating } from '../../services/ratingsApi';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Twitter, 
  Globe, 
  Star, 
  Quote,
  Eye,
  MessageSquare,
  Calendar
} from 'lucide-react';
import StarRating from '../StarRating';
import RatingsList from '../RatingsList';

interface ModernTemplateProps {
  portfolio: Portfolio;
  user?: any;
  isOwnPortfolio: boolean;
  ratings: Rating[];
  hasUserRated: boolean;
  ratingsLoading: boolean;
  hasMoreRatings: boolean;
  setShowRatingModal: (show: boolean) => void;
  handleLoadMoreRatings: () => void;
}

const ModernTemplate: React.FC<ModernTemplateProps> = ({ 
  portfolio,
  user,
  isOwnPortfolio,
  ratings,
  hasUserRated,
  ratingsLoading,
  hasMoreRatings,
  setShowRatingModal,
  handleLoadMoreRatings,
}) => {
  const formatDate = (timestamp: any) => {
    if (!timestamp) return '';
    
    try {
      let date;
      if (timestamp.toDate) {
        date = timestamp.toDate();
      } else if (timestamp._seconds) {
        date = new Date(timestamp._seconds * 1000);
      } else {
        date = new Date(timestamp);
      }
      
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return '';
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid lg:grid-cols-2 xl:grid-cols-5 gap-8 lg:gap-12 xl:gap-16 items-center">
            {/* Content Column */}
            <div className="xl:col-span-3 space-y-6 lg:space-y-8">
              <div className="space-y-4 lg:space-y-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight">
                  {portfolio.heroSection.name}
                </h1>
                <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-medium text-gray-600 leading-relaxed">
                  {portfolio.heroSection.title}
                </h2>
                {portfolio.heroSection.tagline && (
                  <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed max-w-2xl">
                    {portfolio.heroSection.tagline}
                  </p>
                )}
              </div>

              {/* Rating Display */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-4 sm:space-y-0">
                {portfolio.averageRating && portfolio.totalRatings ? (
                  <div className="flex items-center space-x-2">
                    <StarRating rating={portfolio.averageRating} readonly size="md" />
                    <span className="text-lg lg:text-xl font-medium text-gray-900">
                      {portfolio.averageRating.toFixed(1)}
                    </span>
                    <span className="text-gray-600 text-sm lg:text-base">
                      ({portfolio.totalRatings} review{portfolio.totalRatings !== 1 ? 's' : ''})
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <StarRating rating={0} readonly size="md" />
                    <span className="text-gray-600 text-sm lg:text-base">No reviews yet</span>
                  </div>
                )}

                {/* Views Counter */}
                <div className="flex items-center text-gray-600 text-sm lg:text-base">
                  <Eye className="w-4 h-4 lg:w-5 lg:h-5 mr-1" />
                  <span>{portfolio.views || 0} views</span>
                </div>
              </div>

              {/* Rating Button */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-4 sm:space-y-0">
                {user && !isOwnPortfolio && (
                  <button
                    onClick={() => setShowRatingModal(true)}
                    className="flex items-center justify-center sm:justify-start space-x-2 px-6 py-3 lg:px-8 lg:py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium transition-colors text-sm lg:text-base"
                  >
                    <Star className="w-4 h-4 lg:w-5 lg:h-5" />
                    <span>{hasUserRated ? 'Update Rating' : 'Rate Portfolio'}</span>
                  </button>
                )}

                {!user && (
                  <p className="text-sm lg:text-base text-gray-600">
                    <a href="/login" className="text-gray-900 hover:underline">Sign in</a> to rate this portfolio
                  </p>
                )}
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap gap-3 lg:gap-4">
                {portfolio.aboutMe.socials.linkedin && (
                  <a
                    href={portfolio.aboutMe.socials.linkedin}
                    className="p-3 lg:p-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all transform hover:scale-105"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="w-5 h-5 lg:w-6 lg:h-6" />
                  </a>
                )}
                {portfolio.aboutMe.socials.github && (
                  <a
                    href={portfolio.aboutMe.socials.github}
                    className="p-3 lg:p-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all transform hover:scale-105"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-5 h-5 lg:w-6 lg:h-6" />
                  </a>
                )}
                {portfolio.aboutMe.socials.twitter && (
                  <a
                    href={portfolio.aboutMe.socials.twitter}
                    className="p-3 lg:p-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all transform hover:scale-105"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Twitter className="w-5 h-5 lg:w-6 lg:h-6" />
                  </a>
                )}
                {portfolio.aboutMe.socials.website && (
                  <a
                    href={portfolio.aboutMe.socials.website}
                    className="p-3 lg:p-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all transform hover:scale-105"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Globe className="w-5 h-5 lg:w-6 lg:h-6" />
                  </a>
                )}
              </div>
            </div>

            {/* Image Column */}
            <div className="xl:col-span-2 flex justify-center lg:justify-end">
              {portfolio.heroSection.profileImage ? (
                <img
                  src={portfolio.heroSection.profileImage}
                  alt={portfolio.heroSection.name}
                  className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] 2xl:w-[32rem] 2xl:h-[32rem] rounded-3xl object-cover shadow-2xl ring-4 ring-white/20"
                />
              ) : (
                <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] 2xl:w-[32rem] 2xl:h-[32rem] bg-gray-200 rounded-3xl flex items-center justify-center shadow-2xl ring-4 ring-white/20">
                  <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-gray-500">
                    {portfolio.heroSection.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid xl:grid-cols-4 gap-8 lg:gap-12 py-8 lg:py-12">
          {/* Main Content */}
          <div className="xl:col-span-3 space-y-12 lg:space-y-16">
            {/* About Section */}
            <section className="py-12 lg:py-16">
              <div className="grid lg:grid-cols-3 xl:grid-cols-5 gap-8 lg:gap-12">
                <div className="lg:col-span-2 xl:col-span-3 space-y-6 lg:space-y-8">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900">About Me</h2>
                  <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                    {portfolio.aboutMe.bio}
                  </p>
                  {portfolio.skills.length > 0 && (
                    <div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-4 lg:mb-6">Skills</h3>
                      <div className="flex flex-wrap gap-2 lg:gap-3">
                        {portfolio.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="px-3 py-2 lg:px-4 lg:py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full font-medium text-sm lg:text-base transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="xl:col-span-2 bg-gray-50 p-6 lg:p-8 rounded-2xl h-fit">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-6">Contact Info</h3>
                  <div className="space-y-4 lg:space-y-6">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600 flex-shrink-0" />
                      <span className="text-gray-700 text-sm lg:text-base break-all">{portfolio.aboutMe.email}</span>
                    </div>
                    {portfolio.aboutMe.phone && (
                      <div className="flex items-center space-x-3">
                        <Phone className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600 flex-shrink-0" />
                        <span className="text-gray-700 text-sm lg:text-base">{portfolio.aboutMe.phone}</span>
                      </div>
                    )}
                    {portfolio.aboutMe.location && (
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600 flex-shrink-0" />
                        <span className="text-gray-700 text-sm lg:text-base">{portfolio.aboutMe.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Services Section */}
            {portfolio.services.length > 0 && (
              <section className="py-12 lg:py-16 bg-gray-50 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 xl:-mx-12 xl:px-12 rounded-2xl lg:rounded-3xl">
                <div className="max-w-7xl mx-auto">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 text-center mb-8 lg:mb-12">My Services</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 lg:gap-8">
                    {portfolio.services.map((service, index) => (
                      <div key={index} className="bg-white p-6 lg:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-4">
                          {service.title}
                        </h3>
                        <p className="text-gray-700 text-sm lg:text-base leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Portfolio Section */}
            {portfolio.portfolio.length > 0 && (
              <section className="py-12 lg:py-16">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 text-center mb-8 lg:mb-12">Portfolio</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 lg:gap-8">
                  {portfolio.portfolio.map((project, index) => (
                    <div key={index} className="group">
                      <div className="aspect-video bg-gray-100 rounded-2xl overflow-hidden mb-4 lg:mb-6">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gray-200">
                            <span className="text-gray-500 text-sm lg:text-base">Project Image</span>
                          </div>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-2">
                        {project.title}
                      </h3>
                      <p className="text-gray-700 text-sm lg:text-base leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Testimonials Section */}
            {portfolio.testimonials.length > 0 && (
              <section className="py-12 lg:py-16 bg-gray-50 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 xl:-mx-12 xl:px-12 rounded-2xl lg:rounded-3xl">
                <div className="max-w-7xl mx-auto">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 text-center mb-8 lg:mb-12">Testimonials</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 lg:gap-8">
                    {portfolio.testimonials.map((testimonial, index) => (
                      <div key={index} className="bg-white p-6 lg:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <Quote className="w-6 h-6 lg:w-8 lg:h-8 text-gray-400 mb-4" />
                        <p className="text-gray-700 mb-6 text-sm lg:text-base leading-relaxed">
                          "{testimonial.quote}"
                        </p>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-sm lg:text-base">{testimonial.name}</h4>
                          <p className="text-gray-600 text-xs lg:text-sm">
                            {testimonial.role} at {testimonial.company}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Reviews Section */}
            <section className="py-12 lg:py-16">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 space-y-4 sm:space-y-0">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900">Reviews</h2>
                <div className="flex items-center space-x-4">
                  {portfolio.averageRating && portfolio.totalRatings && (
                    <div className="text-right">
                      <div className="flex items-center justify-end space-x-1">
                        <Star className="w-4 h-4 lg:w-5 lg:h-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-sm lg:text-base">{portfolio.averageRating.toFixed(1)}</span>
                      </div>
                      <p className="text-xs lg:text-sm text-gray-500">
                        {portfolio.totalRatings} review{portfolio.totalRatings !== 1 ? 's' : ''}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Rating Distribution */}
              {portfolio.ratingDistribution && portfolio.totalRatings && portfolio.totalRatings > 0 && (
                <div className="mb-8">
                  <h3 className="font-medium text-gray-900 mb-4 text-sm lg:text-base">Rating Breakdown</h3>
                  <div className="space-y-2 lg:space-y-3">
                    {[5, 4, 3, 2, 1].map((rating) => {
                      const count = portfolio.ratingDistribution?.[rating] || 0;
                      const percentage = portfolio.totalRatings ? (count / portfolio.totalRatings) * 100 : 0;
                      
                      return (
                        <div key={rating} className="flex items-center space-x-3">
                          <span className="text-xs lg:text-sm font-medium text-gray-700 w-8 lg:w-10">
                            {rating} <Star className="w-3 h-3 inline fill-yellow-400 text-yellow-400" />
                          </span>
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-xs lg:text-sm text-gray-500 w-8 text-right">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <RatingsList
                ratings={ratings}
                loading={ratingsLoading}
                onLoadMore={handleLoadMoreRatings}
                hasMore={hasMoreRatings}
              />
            </section>
          </div>

          {/* Sidebar */}
          <div className="xl:col-span-1 space-y-6 lg:space-y-8">
            {/* Portfolio Stats */}
            <div className="bg-gray-50 p-6 lg:p-8 rounded-2xl sticky top-8">
              <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4 lg:mb-6">Portfolio Stats</h3>
              <div className="space-y-4 lg:space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-gray-600">
                    <Eye className="w-4 h-4 lg:w-5 lg:h-5 mr-2" />
                    <span className="text-sm lg:text-base">Views</span>
                  </div>
                  <span className="font-medium text-gray-900 text-sm lg:text-base">{portfolio.views || 0}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-gray-600">
                    <Star className="w-4 h-4 lg:w-5 lg:h-5 mr-2" />
                    <span className="text-sm lg:text-base">Avg Rating</span>
                  </div>
                  <span className="font-medium text-gray-900 text-sm lg:text-base">
                    {portfolio.averageRating ? portfolio.averageRating.toFixed(1) : 'N/A'}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-gray-600">
                    <MessageSquare className="w-4 h-4 lg:w-5 lg:h-5 mr-2" />
                    <span className="text-sm lg:text-base">Reviews</span>
                  </div>
                  <span className="font-medium text-gray-900 text-sm lg:text-base">{portfolio.totalRatings || 0}</span>
                </div>
                
                {portfolio.createdAt && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 lg:w-5 lg:h-5 mr-2" />
                      <span className="text-sm lg:text-base">Member Since</span>
                    </div>
                    <span className="font-medium text-gray-900 text-xs lg:text-sm">
                      {formatDate(portfolio.createdAt)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <section className="py-16 lg:py-20 xl:py-24 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-6 lg:mb-8">Let's Work Together</h2>
          {portfolio.contact.message && (
            <p className="text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-700 mb-8 lg:mb-12 leading-relaxed">
              {portfolio.contact.message}
            </p>
          )}
          <div className="flex flex-col sm:flex-row justify-center gap-4 lg:gap-6">
            <a
              href={`mailto:${portfolio.contact.email || portfolio.aboutMe.email}`}
              className="flex items-center justify-center space-x-2 px-6 py-3 lg:px-8 lg:py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium transition-all transform hover:scale-105 text-sm lg:text-base"
            >
              <Mail className="w-5 h-5 lg:w-6 lg:h-6" />
              <span>Send Email</span>
            </a>
            {portfolio.contact.phone && (
              <a
                href={`tel:${portfolio.contact.phone}`}
                className="flex items-center justify-center space-x-2 px-6 py-3 lg:px-8 lg:py-4 border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white rounded-xl font-medium transition-all transform hover:scale-105 text-sm lg:text-base"
              >
                <Phone className="w-5 h-5 lg:w-6 lg:h-6" />
                <span>Call Me</span>
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ModernTemplate;