// CreativeTemplate.tsx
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
  Sparkles,
  Eye,
  MessageSquare,
  Calendar
} from 'lucide-react';
import StarRating from '../StarRating';
import RatingsList from '../RatingsList';

interface CreativeTemplateProps {
  portfolio: Portfolio;
  user?: any;
  isOwnPortfolio: boolean;
  ratings: Rating[];
  userRating: Rating | null;
  hasUserRated: boolean;
  ratingsLoading: boolean;
  hasMoreRatings: boolean;
  setShowRatingModal: (show: boolean) => void;
  handleLoadMoreRatings: () => void;
}

const CreativeTemplate: React.FC<CreativeTemplateProps> = ({ 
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
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-pink-500 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            {portfolio.heroSection.profileImage ? (
              <img
                src={portfolio.heroSection.profileImage}
                alt={portfolio.heroSection.name}
                className="w-48 h-48 rounded-full object-cover mx-auto mb-8 ring-4 ring-white/20 shadow-2xl"
              />
            ) : (
              <div className="w-48 h-48 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8 ring-4 ring-white/20 shadow-2xl">
                <span className="text-6xl font-bold text-white/80">
                  {portfolio.heroSection.name.charAt(0)}
                </span>
              </div>
            )}
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {portfolio.heroSection.name}
          </h1>
          <h2 className="text-3xl font-medium text-gray-300 mb-8">
            {portfolio.heroSection.title}
          </h2>
          {portfolio.heroSection.tagline && (
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
              {portfolio.heroSection.tagline}
            </p>
          )}

          {/* Rating Display */}
          <div className="flex justify-center items-center space-x-8 mb-8">
            {portfolio.averageRating && portfolio.totalRatings ? (
              <div className="flex items-center space-x-2">
                <StarRating rating={portfolio.averageRating} readonly size="lg" />
                <span className="text-xl font-medium text-white">
                  {portfolio.averageRating.toFixed(1)}
                </span>
                <span className="text-gray-300">
                  ({portfolio.totalRatings} review{portfolio.totalRatings !== 1 ? 's' : ''})
                </span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <StarRating rating={0} readonly size="lg" />
                <span className="text-gray-300">No reviews yet</span>
              </div>
            )}

            {/* Views Counter */}
            <div className="flex items-center text-gray-300">
              <Eye className="w-5 h-5 mr-2" />
              <span>{portfolio.views || 0} views</span>
            </div>
          </div>

          {/* Rating Button */}
          <div className="flex justify-center items-center space-x-4 mb-12">
            {user && !isOwnPortfolio && (
              <button
                onClick={() => setShowRatingModal(true)}
                className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white rounded-2xl font-medium transition-all transform hover:scale-105"
              >
                <Star className="w-5 h-5" />
                <span>{hasUserRated ? 'Update Rating' : 'Rate Portfolio'}</span>
              </button>
            )}

            {!user && (
              <p className="text-gray-300">
                <a href="/login" className="text-white hover:text-purple-300 transition-colors">Sign in</a> to rate this portfolio
              </p>
            )}
          </div>

          <div className="flex justify-center space-x-6">
            {portfolio.aboutMe.socials.linkedin && (
              <a
                href={portfolio.aboutMe.socials.linkedin}
                className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all transform hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            )}
            {portfolio.aboutMe.socials.github && (
              <a
                href={portfolio.aboutMe.socials.github}
                className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all transform hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-6 h-6" />
              </a>
            )}
            {portfolio.aboutMe.socials.twitter && (
              <a
                href={portfolio.aboutMe.socials.twitter}
                className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all transform hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="w-6 h-6" />
              </a>
            )}
            {portfolio.aboutMe.socials.website && (
              <a
                href={portfolio.aboutMe.socials.website}
                className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all transform hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Globe className="w-6 h-6" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center mb-8">
                <Sparkles className="w-8 h-8 text-purple-400 mr-3" />
                <h2 className="text-4xl font-bold">About Me</h2>
              </div>
              <p className="text-xl text-gray-300 leading-relaxed mb-8">
                {portfolio.aboutMe.bio}
              </p>
              {portfolio.skills.length > 0 && (
                <div>
                  <h3 className="text-2xl font-semibold mb-6 text-purple-400">Skills & Expertise</h3>
                  <div className="flex flex-wrap gap-4">
                    {portfolio.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-2xl font-medium border border-white/20 hover:bg-white/20 transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-semibold mb-8 text-purple-400">Get In Touch</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-white/10 rounded-xl">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-gray-300">{portfolio.aboutMe.email}</span>
                </div>
                {portfolio.aboutMe.phone && (
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white/10 rounded-xl">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span className="text-gray-300">{portfolio.aboutMe.phone}</span>
                  </div>
                )}
                {portfolio.aboutMe.location && (
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white/10 rounded-xl">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="text-gray-300">{portfolio.aboutMe.location}</span>
                  </div>
                )}
              </div>

              {/* Portfolio Stats in Sidebar */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <h4 className="text-lg font-semibold mb-4 text-purple-400">Portfolio Stats</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-300">
                      <Eye className="w-4 h-4 mr-2" />
                      <span>Views</span>
                    </div>
                    <span className="font-medium text-white">{portfolio.views || 0}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-300">
                      <Star className="w-4 h-4 mr-2" />
                      <span>Rating</span>
                    </div>
                    <span className="font-medium text-white">
                      {portfolio.averageRating ? portfolio.averageRating.toFixed(1) : 'N/A'}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-300">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      <span>Reviews</span>
                    </div>
                    <span className="font-medium text-white">{portfolio.totalRatings || 0}</span>
                  </div>
                  
                  {portfolio.createdAt && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-gray-300">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>Member</span>
                      </div>
                      <span className="font-medium text-white">
                        {formatDate(portfolio.createdAt)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      {portfolio.services.length > 0 && (
        <section className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20"></div>
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">My Services</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolio.services.map((service, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all transform hover:scale-105">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl flex items-center justify-center mb-6">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-purple-400">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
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
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Featured Work</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {portfolio.portfolio.map((project, index) => (
                <div key={index} className="group relative overflow-hidden rounded-3xl">
                  <div className="aspect-video">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                        <span className="text-gray-400 text-lg">Project Image</span>
                      </div>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <h3 className="text-2xl font-bold mb-2 text-white">
                        {project.title}
                      </h3>
                      <p className="text-gray-200">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      {portfolio.testimonials.length > 0 && (
        <section className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-pink-900/20"></div>
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">What Clients Say</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolio.testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
                  <Quote className="w-10 h-10 text-purple-400 mb-6" />
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-bold">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/20 to-purple-900/20"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold text-white">Reviews</h2>
            <div className="flex items-center space-x-4">
              {portfolio.averageRating && portfolio.totalRatings && (
                <div className="text-right">
                  <div className="flex items-center justify-end space-x-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-white text-lg">{portfolio.averageRating.toFixed(1)}</span>
                  </div>
                  <p className="text-sm text-gray-300">
                    {portfolio.totalRatings} review{portfolio.totalRatings !== 1 ? 's' : ''}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Rating Distribution */}
          {portfolio.ratingDistribution && portfolio.totalRatings && portfolio.totalRatings > 0 && (
            <div className="mb-12 bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
              <h3 className="font-medium text-white mb-6 text-lg">Rating Breakdown</h3>
              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map((rating) => {
                  const count = portfolio.ratingDistribution?.[rating] || 0;
                  const percentage = portfolio.totalRatings ? (count / portfolio.totalRatings) * 100 : 0;
                  
                  return (
                    <div key={rating} className="flex items-center space-x-4">
                      <span className="text-sm font-medium text-gray-300 w-10">
                        {rating} <Star className="w-3 h-3 inline fill-yellow-400 text-yellow-400" />
                      </span>
                      <div className="flex-1 bg-white/10 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-300 w-8 text-right">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Reviews List */}
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 p-8">
            <RatingsList
              ratings={ratings}
              loading={ratingsLoading}
              onLoadMore={handleLoadMoreRatings}
              hasMore={hasMoreRatings}
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-8">Ready to Create Something Amazing?</h2>
          {portfolio.contact.message && (
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              {portfolio.contact.message}
            </p>
          )}
          <div className="flex justify-center space-x-6">
            <a
              href={`mailto:${portfolio.contact.email || portfolio.aboutMe.email}`}
              className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-2xl font-medium transition-all transform hover:scale-105"
            >
              <Mail className="w-5 h-5" />
              <span>Let's Talk</span>
            </a>
            {portfolio.contact.phone && (
              <a
                href={`tel:${portfolio.contact.phone}`}
                className="flex items-center space-x-3 px-8 py-4 border-2 border-white/20 text-white hover:bg-white/10 rounded-2xl font-medium transition-all transform hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                <span>Call Me</span>
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CreativeTemplate;