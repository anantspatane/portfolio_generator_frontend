import React, { useState, useEffect } from 'react';
import { Eye, ArrowRight, X, Star, Github, Linkedin, Globe, Mail, Phone, MapPin, Sparkles, Quote, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// StarRating Component
const StarRating: React.FC<{ rating: number; size?: 'sm' | 'md' | 'lg' }> = ({ 
  rating, 
  size = 'md' 
}) => {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${sizeClasses[size]} ${
            star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

// Mock Modern Template Component
const ModernTemplate: React.FC<{ portfolio: any }> = ({ portfolio }) => (
  <div className="bg-white text-gray-900 min-h-screen">
    {/* Hero Section */}
    <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 xl:grid-cols-5 gap-8 lg:gap-16 items-center">
          <div className="xl:col-span-3 space-y-6 lg:space-y-8 text-center lg:text-left">
            <div className="space-y-4 lg:space-y-6">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                {portfolio.heroSection.name}
              </h1>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-gray-600 leading-relaxed">
                {portfolio.heroSection.title}
              </h2>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {portfolio.heroSection.tagline}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="flex items-center space-x-2">
                <StarRating rating={portfolio.averageRating} size="lg" />
                <span className="text-xl font-medium text-gray-900">
                  {portfolio.averageRating.toFixed(1)}
                </span>
                <span className="text-gray-600">
                  ({portfolio.totalRatings} reviews)
                </span>
              </div>
            </div>

            <div className="flex justify-center lg:justify-start gap-3 sm:gap-4">
              {portfolio.aboutMe.socials.linkedin && (
                <div className="p-3 sm:p-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors cursor-pointer">
                  <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              )}
              {portfolio.aboutMe.socials.github && (
                <div className="p-3 sm:p-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors cursor-pointer">
                  <Github className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              )}
              {portfolio.aboutMe.socials.website && (
                <div className="p-3 sm:p-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors cursor-pointer">
                  <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              )}
            </div>
          </div>

          <div className="xl:col-span-2 flex justify-center order-first lg:order-last">
            <div className="w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 bg-gray-200 rounded-3xl flex items-center justify-center shadow-2xl">
              <span className="text-4xl sm:text-6xl lg:text-8xl font-bold text-gray-500">
                {portfolio.heroSection.name.charAt(0)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* About Section */}
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-3 xl:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2 xl:col-span-3 space-y-6 lg:space-y-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">About Me</h2>
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
              {portfolio.aboutMe.bio}
            </p>
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 lg:mb-6">Skills</h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {portfolio.skills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 sm:px-4 py-2 bg-gray-100 text-gray-800 rounded-full font-medium text-sm sm:text-base hover:bg-gray-200 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-1 xl:col-span-2">
            <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 h-fit">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 lg:mb-6">Contact Info</h3>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center text-sm sm:text-base text-gray-600">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-3 flex-shrink-0" />
                  <span className="truncate">{portfolio.aboutMe.email}</span>
                </div>
                <div className="flex items-center text-sm sm:text-base text-gray-600">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-3 flex-shrink-0" />
                  <span>{portfolio.aboutMe.phone}</span>
                </div>
                <div className="flex items-center text-sm sm:text-base text-gray-600">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mr-3 flex-shrink-0" />
                  <span>{portfolio.aboutMe.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Services Section */}
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-12 lg:mb-16 text-center">Services</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {portfolio.services.map((service: any, index: number) => (
            <div key={index} className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Portfolio Section */}
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-12 lg:mb-16 text-center">Portfolio</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {portfolio.portfolio.map((project: any, index: number) => (
            <div key={index} className="group cursor-pointer">
              <div className="aspect-video bg-gray-200 rounded-2xl mb-4 lg:mb-6 flex items-center justify-center group-hover:bg-gray-300 transition-colors">
                <span className="text-gray-500 font-medium text-sm sm:text-base">Project {index + 1}</span>
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials Section */}
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-12 lg:mb-16 text-center">Testimonials</h2>
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {portfolio.testimonials.map((testimonial: any, index: number) => (
            <div key={index} className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 mb-3 sm:mb-4" />
              <p className="text-lg sm:text-xl text-gray-700 mb-4 sm:mb-6 leading-relaxed">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <span className="font-semibold text-gray-600 text-sm sm:text-base">{testimonial.name.charAt(0)}</span>
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 text-sm sm:text-base truncate">{testimonial.name}</p>
                  <p className="text-gray-600 text-xs sm:text-sm truncate">{testimonial.role} at {testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

// Mock Creative Template Component
const CreativeTemplate: React.FC<{ portfolio: any }> = ({ portfolio }) => (
  <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white min-h-screen">
    {/* Hero Section */}
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 sm:w-56 sm:h-56 lg:w-72 lg:h-72 bg-pink-500 rounded-full blur-3xl animate-pulse"></div>
      </div>
      <div className="relative max-w-6xl mx-auto text-center">
        <div className="mb-6 lg:mb-8">
          <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 lg:mb-8 ring-2 sm:ring-4 ring-white/20 shadow-2xl">
            <span className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white/80">
              {portfolio.heroSection.name.charAt(0)}
            </span>
          </div>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 lg:mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          {portfolio.heroSection.name}
        </h1>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium text-gray-300 mb-6 lg:mb-8">
          {portfolio.heroSection.title}
        </h2>
        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-6 lg:mb-8 px-4">
          {portfolio.heroSection.tagline}
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 mb-8 lg:mb-12">
          <div className="flex items-center space-x-2">
            <StarRating rating={portfolio.averageRating} size="lg" />
            <span className="text-lg sm:text-xl font-medium text-white">
              {portfolio.averageRating.toFixed(1)}
            </span>
            <span className="text-gray-300 text-sm sm:text-base">
              ({portfolio.totalRatings} reviews)
            </span>
          </div>
        </div>

        <div className="flex justify-center space-x-4 sm:space-x-6">
          {portfolio.aboutMe.socials.linkedin && (
            <div className="p-3 sm:p-4 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-colors cursor-pointer">
              <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
          )}
          {portfolio.aboutMe.socials.github && (
            <div className="p-3 sm:p-4 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-colors cursor-pointer">
              <Github className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
          )}
          {portfolio.aboutMe.socials.website && (
            <div className="p-3 sm:p-4 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-colors cursor-pointer">
              <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
          )}
        </div>
      </div>
    </section>

    {/* About Section */}
    <section className="py-16 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6 lg:mb-8">
              <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400 mr-3" />
              <h2 className="text-3xl sm:text-4xl font-bold">About Me</h2>
            </div>
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-6 lg:mb-8">
              {portfolio.aboutMe.bio}
            </p>
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 lg:mb-6 text-purple-400">Skills</h3>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {portfolio.skills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="px-4 sm:px-6 py-2 sm:py-3 bg-white/10 backdrop-blur-sm text-white rounded-2xl font-medium border border-white/20 hover:bg-white/20 transition-colors cursor-pointer text-sm sm:text-base"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10">
              <h3 className="text-lg sm:text-xl font-semibold text-purple-400 mb-4 lg:mb-6">Get In Touch</h3>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center text-gray-300 text-sm sm:text-base">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-purple-400 flex-shrink-0" />
                  <span className="truncate">{portfolio.aboutMe.email}</span>
                </div>
                <div className="flex items-center text-gray-300 text-sm sm:text-base">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-purple-400 flex-shrink-0" />
                  <span>{portfolio.aboutMe.phone}</span>
                </div>
                <div className="flex items-center text-gray-300 text-sm sm:text-base">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-purple-400 flex-shrink-0" />
                  <span>{portfolio.aboutMe.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Services Section */}
    <section className="py-16 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center mb-12 lg:mb-16">
          <MessageSquare className="w-6 h-6 sm:w-8 sm:h-8 text-pink-400 mr-3" />
          <h2 className="text-3xl sm:text-4xl font-bold text-center">What I Do</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {portfolio.services.map((service: any, index: number) => (
            <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10 hover:bg-white/10 transition-colors group cursor-pointer">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4 group-hover:text-purple-300 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Portfolio Section */}
    <section className="py-16 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center mb-12 lg:mb-16">
          <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400 mr-3" />
          <h2 className="text-3xl sm:text-4xl font-bold text-center">Featured Work</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {portfolio.portfolio.map((project: any, index: number) => (
            <div key={index} className="group cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl mb-4 lg:mb-6 flex items-center justify-center border border-white/10 group-hover:border-purple-400/50 transition-colors backdrop-blur-sm">
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" />
                  </div>
                  <span className="text-purple-300 font-medium text-sm sm:text-base">Project {index + 1}</span>
                </div>
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-300 text-sm sm:text-base">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials Section */}
    <section className="py-16 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center mb-12 lg:mb-16">
          <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-green-400 mr-3" />
          <h2 className="text-3xl sm:text-4xl font-bold text-center">Client Love</h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {portfolio.testimonials.map((testimonial: any, index: number) => (
            <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10 hover:bg-white/10 transition-colors">
              <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-green-400 mb-3 sm:mb-4" />
              <p className="text-lg sm:text-xl text-gray-300 mb-4 sm:mb-6 leading-relaxed">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <span className="font-semibold text-white text-sm sm:text-base">{testimonial.name.charAt(0)}</span>
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-white text-sm sm:text-base truncate">{testimonial.name}</p>
                  <p className="text-gray-400 text-xs sm:text-sm truncate">{testimonial.role} at {testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

// Template preview thumbnails
const ModernThumbnail: React.FC = () => (
  <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
    <div className="text-center p-4 sm:p-6 lg:p-8">
      <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gray-300 rounded-full mx-auto mb-3 sm:mb-4 flex items-center justify-center">
        <span className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-600">AJ</span>
      </div>
      <h3 className="text-sm sm:text-base lg:text-lg font-bold text-gray-900 mb-1">Alex Johnson</h3>
      <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">Full Stack Developer</p>
      <div className="flex justify-center space-x-1 sm:space-x-2 mb-3 sm:mb-4">
        <div className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-gray-900 rounded"></div>
        <div className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-gray-900 rounded"></div>
        <div className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-gray-900 rounded"></div>
      </div>
      <div className="space-y-1">
        <div className="h-1.5 sm:h-2 bg-gray-200 rounded w-3/4 mx-auto"></div>
        <div className="h-1.5 sm:h-2 bg-gray-200 rounded w-1/2 mx-auto"></div>
      </div>
    </div>
  </div>
);

const CreativeThumbnail: React.FC = () => (
  <div className="w-full h-full bg-gradient-to-br from-purple-900 via-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
    <div className="absolute inset-0 opacity-20">
      <div className="absolute top-1/4 left-1/4 w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-blue-500 rounded-full blur-xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-10 h-10 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-purple-500 rounded-full blur-xl"></div>
    </div>
    <div className="text-center p-4 sm:p-6 lg:p-8 relative z-10 select-none pointer-events-none">
      <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-white/10 rounded-full mx-auto mb-3 sm:mb-4 flex items-center justify-center border border-white/20 sm:border-2">
        <span className="text-lg sm:text-xl lg:text-2xl font-bold text-white">AJ</span>
      </div>
      <h3 className="text-sm sm:text-base lg:text-lg font-bold text-white mb-1">Alex Johnson</h3>
      <p className="text-xs sm:text-sm text-purple-200 mb-2 sm:mb-3">Creative Developer</p>
      <div className="flex justify-center space-x-1 sm:space-x-2 mb-3 sm:mb-4">
        <div className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-white/20 rounded backdrop-blur-sm"></div>
        <div className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-white/20 rounded backdrop-blur-sm"></div>
        <div className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-white/20 rounded backdrop-blur-sm"></div>
      </div>
      <div className="space-y-1">
        <div className="h-1.5 sm:h-2 bg-white/20 rounded w-3/4 mx-auto"></div>
        <div className="h-1.5 sm:h-2 bg-white/20 rounded w-1/2 mx-auto"></div>
      </div>
    </div>
  </div>
);

// Sample portfolio data
const samplePortfolioData = {
  modern: {
    id: "sample-modern",
    userId: "sample",
    templateId: "modern",
    heroSection: {
      name: "Alex Johnson",
      title: "Full Stack Developer",
      tagline: "Building scalable applications with clean, efficient code",
      profileImage: null
    },
    aboutMe: {
      bio: "Passionate developer with 5+ years of experience building scalable web applications. I specialize in creating robust, user-friendly solutions that drive business growth.",
      email: "alex@example.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      socials: {
        linkedin: "https://linkedin.com/in/alexjohnson",
        github: "https://github.com/alexjohnson",
        twitter: "https://twitter.com/alexjohnson",
        website: "https://alexjohnson.dev"
      }
    },
    skills: ["React", "Node.js", "TypeScript", "Python", "AWS", "GraphQL"],
    services: [
      { title: "Web Development", description: "Custom web applications built with modern technologies and best practices" },
      { title: "System Architecture", description: "Scalable backend systems and cloud infrastructure design" },
      { title: "Consulting", description: "Technical consulting for startups and established businesses" }
    ],
    portfolio: [
      { title: "E-commerce Platform", description: "Full-stack e-commerce solution with React and Node.js", image: null },
      { title: "Analytics Dashboard", description: "Real-time analytics dashboard for business intelligence", image: null },
      { title: "Mobile App", description: "Cross-platform mobile app with React Native", image: null }
    ],
    testimonials: [
      { name: "Sarah Wilson", role: "CTO", company: "TechCorp", quote: "Alex delivered exceptional work on time and exceeded our expectations." },
      { name: "Mike Chen", role: "Product Manager", company: "StartupXYZ", quote: "Professional, skilled, and great communication throughout the project." }
    ],
    contact: {
      email: "alex@example.com",
      phone: "+1 (555) 123-4567",
      message: "Let's work together to bring your ideas to life with clean, efficient code."
    },
    averageRating: 4.8,
    totalRatings: 23,
    views: 1247,
    createdAt: new Date('2023-01-15'),
    ratingDistribution: { 5: 18, 4: 4, 3: 1, 2: 0, 1: 0 },
    isPublic: true,
    lastUpdated: new Date()
  },
  creative: {
    id: "sample-creative",
    userId: "sample",
    templateId: "creative",
    heroSection: {
      name: "Alex Johnson",
      title: "Creative Developer",
      tagline: "Crafting immersive digital experiences that inspire and engage",
      profileImage: null
    },
    aboutMe: {
      bio: "Creative technologist blending art and code to create unforgettable digital experiences. I believe in pushing boundaries and challenging conventions.",
      email: "alex@example.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      socials: {
        linkedin: "https://linkedin.com/in/alexjohnson",
        github: "https://github.com/alexjohnson",
        twitter: "https://twitter.com/alexjohnson",
        website: "https://alexjohnson.dev"
      }
    },
    skills: ["Three.js", "WebGL", "Creative Coding", "UI/UX Design", "Animation", "Blender"],
    services: [
      { title: "Creative Development", description: "Interactive experiences that blur the line between art and technology" },
      { title: "Visual Design", description: "Compelling visual narratives that captivate and engage audiences" },
      { title: "Consulting", description: "Creative direction and technical guidance for ambitious projects" }
    ],
    portfolio: [
      { title: "Interactive Art Installation", description: "Immersive digital art piece using WebGL and motion sensors", image: null },
      { title: "Brand Experience", description: "Interactive brand experience for luxury fashion company", image: null },
      { title: "Creative Portfolio", description: "Award-winning portfolio site with custom animations", image: null }
    ],
    testimonials: [
      { name: "Sarah Wilson", role: "Creative Director", company: "CreativeStudio", quote: "Alex's creative vision transformed our brand into something truly extraordinary." },
      { name: "Mike Chen", role: "Art Director", company: "DesignCorp", quote: "Working with Alex was like watching magic happen. Pure creative genius." }
    ],
    contact: {
      email: "alex@example.com",
      phone: "+1 (555) 123-4567",
      message: "Ready to create something extraordinary? Let's push the boundaries together."
    },
    averageRating: 4.9,
    totalRatings: 18,
    views: 892,
    createdAt: new Date('2023-02-20'),
    ratingDistribution: { 5: 16, 4: 2, 3: 0, 2: 0, 1: 0 },
    isPublic: true,
    lastUpdated: new Date()
  }
};

const templates = [
  {
    id: 'modern',
    name: 'Modern Template',
    description: 'Clean and professional design with focus on typography and minimalism',
    features: ['Responsive Design', 'Clean Typography', 'Smooth Animations', 'SEO Optimized'],
    thumbnail: ModernThumbnail,
    component: ModernTemplate,
    gradient: 'from-gray-50 to-gray-100',
    accentColor: 'bg-gray-900 hover:bg-gray-800'
  },
  {
    id: 'creative',
    name: 'Creative Template',
    description: 'Bold and vibrant design perfect for creative professionals and artists',
    features: ['Visual Portfolio', 'Interactive Elements', 'Custom Animations', 'Media Rich'],
    thumbnail: CreativeThumbnail,
    component: CreativeTemplate,
    gradient: 'from-purple-900 to-pink-900',
    accentColor: 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700'
  }
];

const TemplateSelection: React.FC = () => {
  const [selectedPreview, setSelectedPreview] = useState<string | null>(null);
  const [hoveredTemplate, setHoveredTemplate] = useState<string | null>(null);
  const navigate = useNavigate();
  const handleSelectTemplate = (templateId: string) => {
    if (typeof window !== 'undefined') {
      navigate(`/form/${templateId}`);
    }
  };

  const openPreview = (templateId: string) => {
    setSelectedPreview(templateId);
  };

  const closePreview = () => {
    setSelectedPreview(null);
  };

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedPreview) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedPreview]);

  const PreviewModal = ({ templateId }: { templateId: string }) => {
    const template = templates.find(t => t.id === templateId);
    const portfolio = samplePortfolioData[templateId as keyof typeof samplePortfolioData];
    const TemplateComponent = template?.component;

    if (!template || !TemplateComponent || !portfolio) return null;

    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-300">
        <div className="bg-white rounded-xl sm:rounded-2xl max-w-7xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-300">
          <div className="sticky top-0 bg-white/90 backdrop-blur-sm border-b border-gray-200 p-3 sm:p-4 flex items-center justify-between rounded-t-xl sm:rounded-t-2xl z-10">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900">{template.name} Preview</h3>
              <p className="text-xs sm:text-sm text-gray-600">Full template preview with sample portfolio data</p>
            </div>
            <button
              onClick={closePreview}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors flex-shrink-0"
              aria-label="Close preview"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
          <div className="overflow-y-auto max-h-[calc(95vh-120px)] sm:max-h-[calc(90vh-140px)]">
            <TemplateComponent portfolio={portfolio} />
          </div>
          <div className="sticky bottom-0 bg-white/90 backdrop-blur-sm border-t border-gray-200 p-3 sm:p-4 flex justify-center rounded-b-xl sm:rounded-b-2xl">
            <button
              onClick={() => {
                closePreview();
                handleSelectTemplate(templateId);
              }}
              className={`px-6 sm:px-8 py-2 sm:py-3 ${template.accentColor} text-white rounded-xl font-medium transition-all flex items-center space-x-2 transform hover:scale-105 shadow-lg text-sm sm:text-base`}
            >
              <span>Use This Template</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 animate-in fade-in slide-in-from-bottom-4 duration-800">
          <div className="inline-flex items-center space-x-2 bg-gray-100 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" />
            <span className="text-xs sm:text-sm font-medium text-gray-700">Choose Your Style</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Select Your Perfect
            <span className="bg-gradient-to-r from-gray-600 to-gray-900 bg-clip-text text-transparent"> Template</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed px-4">
            Choose from our professionally designed templates and customize it with your content to create a stunning portfolio
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {templates.map((template, index) => (
            <div 
              key={template.id} 
              className={`group relative bg-white rounded-2xl sm:rounded-3xl border border-gray-100 overflow-hidden transition-all hover:shadow-2xl hover:shadow-gray-900/10 hover:-translate-y-1 sm:hover:-translate-y-2 animate-in fade-in slide-in-from-bottom-8 duration-800`}
              style={{ animationDelay: `${index * 200}ms` }}
              onMouseEnter={() => setHoveredTemplate(template.id)}
              onMouseLeave={() => setHoveredTemplate(null)}
            >
              {/* Animated background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${template.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* Preview Area */}
              <div className="aspect-video bg-gray-50 relative overflow-hidden">
                {/* Template Thumbnail */}
                <template.thumbnail />
                
                {/* Hover overlay - Fixed for Creative template */}
                <div 
                  className={`absolute inset-0 bg-black/20 backdrop-blur-[1px] transition-all duration-300 ${hoveredTemplate === template.id ? 'opacity-100' : 'opacity-0'}`}
                  style={{ pointerEvents: hoveredTemplate === template.id ? 'auto' : 'none' }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        openPreview(template.id);
                      }}
                      className="bg-white/90 backdrop-blur-sm text-gray-900 px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-medium transition-all transform hover:scale-105 flex items-center space-x-2 shadow-lg text-sm sm:text-base"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Preview Template</span>
                    </button>
                  </div>
                </div>

                {/* Floating stats badge */}
                <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-white/90 backdrop-blur-sm rounded-lg px-2 sm:px-3 py-1 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3 h-3 text-gray-600" />
                    <span className="text-xs font-medium text-gray-700">Live Preview</span>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors">
                    {template.name}
                  </h3>
                  <div className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${template.id === 'modern' ? 'bg-gray-900' : 'bg-purple-600'} animate-pulse`}></div>
                </div>
                
                <p className="text-gray-600 mb-5 sm:mb-6 leading-relaxed text-sm sm:text-base">
                  {template.description}
                </p>
                
                {/* Features */}
                <div className="mb-6 sm:mb-8">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center">
                    <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-gray-400" />
                    Key Features
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                    {template.features.map((feature, featureIndex) => (
                      <div 
                        key={featureIndex} 
                        className="flex items-center text-sm text-gray-600 animate-in fade-in slide-in-from-left duration-500"
                        style={{ animationDelay: `${(index * 200) + (featureIndex * 100)}ms` }}
                      >
                        <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 ${template.id === 'modern' ? 'bg-gray-900' : 'bg-purple-600'} rounded-full mr-2 sm:mr-3 animate-pulse flex-shrink-0`} style={{ animationDelay: `${featureIndex * 200}ms` }}></div>
                        <span className="text-xs sm:text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                  <button 
                    onClick={() => openPreview(template.id)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 sm:py-3 px-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center group-hover:transform group-hover:scale-105 text-sm sm:text-base"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </button>
                  <button
                    onClick={() => handleSelectTemplate(template.id)}
                    className={`flex-1 ${template.accentColor} text-white py-2.5 sm:py-3 px-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center group-hover:transform group-hover:scale-105 text-sm sm:text-base`}
                  >
                    <span>Select</span>
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-full h-0.5 sm:h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className={`absolute bottom-0 left-0 w-full h-0.5 sm:h-1 ${template.id === 'modern' ? 'bg-gradient-to-r from-gray-900/50 via-gray-900 to-gray-900/50' : 'bg-gradient-to-r from-purple-600/50 via-purple-600 to-purple-600/50'} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 sm:mt-16 animate-in fade-in slide-in-from-bottom-4 duration-800 delay-1000">
          <p className="text-gray-500 text-xs sm:text-sm px-4">
            Need help choosing? Each template is fully customizable and optimized for all devices.
          </p>
        </div>
      </div>

      {/* Preview Modal */}
      {selectedPreview && <PreviewModal templateId={selectedPreview} />}
    </div>
  );
};

export default TemplateSelection;