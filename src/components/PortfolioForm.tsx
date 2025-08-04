// src/components/PortfolioForm.tsx
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { portfolioApi } from '../services/portfolioApi';
import type { PortfolioData } from '../types';
import { Save, ArrowLeft, Upload, Plus, Trash2, Loader, X } from 'lucide-react';

const PortfolioForm: React.FC = () => {
  const { templateId } = useParams<{ templateId: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  
  // Upload states
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [skillSearch, setSkillSearch] = useState('');
  const [showSkillDropdown, setShowSkillDropdown] = useState(false);

  const predefinedSkills = [
    // Programming Languages
    'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'Swift', 'Kotlin',
    'PHP', 'Ruby', 'Scala', 'R', 'MATLAB', 'Dart', 'Objective-C', 'Perl', 'Shell Scripting',
    
    // Frontend Technologies
    'React', 'Vue.js', 'Angular', 'Next.js', 'Nuxt.js', 'Svelte', 'HTML5', 'CSS3', 'SASS', 'LESS',
    'Tailwind CSS', 'Bootstrap', 'Material-UI', 'Ant Design', 'Chakra UI', 'jQuery', 'D3.js',
    
    // Backend Technologies
    'Node.js', 'Express.js', 'Django', 'Flask', 'FastAPI', 'Spring Boot', 'ASP.NET', 'Laravel',
    'Ruby on Rails', 'Phoenix', 'Gin', 'Echo', 'Koa.js', 'NestJS',
    
    // Databases
    'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Oracle', 'SQL Server', 'Cassandra',
    'DynamoDB', 'Firebase Firestore', 'Elasticsearch', 'Neo4j',
    
    // Cloud & DevOps
    'AWS', 'Google Cloud', 'Microsoft Azure', 'Docker', 'Kubernetes', 'Jenkins', 'GitLab CI',
    'GitHub Actions', 'Terraform', 'Ansible', 'Chef', 'Puppet', 'Vagrant', 'Nginx', 'Apache',
    
    // Mobile Development
    'React Native', 'Flutter', 'iOS Development', 'Android Development', 'Xamarin', 'Ionic',
    'Cordova', 'PhoneGap',
    
    // Tools & Technologies
    'Git', 'SVN', 'Webpack', 'Vite', 'Parcel', 'Babel', 'ESLint', 'Prettier', 'Jest', 'Cypress',
    'Selenium', 'Postman', 'Figma', 'Adobe XD', 'Sketch', 'InVision', 'Photoshop', 'Illustrator',
    
    // Data Science & AI
    'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas',
    'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter', 'Apache Spark', 'Hadoop', 'Tableau', 'Power BI',
    
    // Soft Skills
    'Project Management', 'Team Leadership', 'Agile', 'Scrum', 'Communication', 'Problem Solving',
    'Critical Thinking', 'Time Management', 'Public Speaking', 'Mentoring', 'Code Review',
    'Technical Writing', 'Requirements Analysis', 'System Design', 'Architecture Design'
  ];

  const [formData, setFormData] = useState<PortfolioData>({
    templateId: templateId || 'modern',
    heroSection: {
      name: '',
      title: '',
      tagline: '',
      profileImage: ''
    },
    aboutMe: {
      bio: '',
      email: '',
      phone: '',
      location: '',
      socials: {
        linkedin: '',
        twitter: '',
        github: '',
        website: ''
      }
    },
    skills: [],
    services: [],
    portfolio: [],
    testimonials: [],
    blog: {
      title: '',
      summary: ''
    },
    contact: {
      message: '',
      email: '',
      phone: ''
    }
  });

  const sections = [
    'Hero Section',
    'About Me',
    'Skills',
    'Services',
    'Portfolio',
    'Testimonials',
    'Blog',
    'Contact'
  ];

  // File upload handler
  const handleFileUpload = async (file: File, onSuccess: (url: string) => void, progressKey?: string) => {
    if (progressKey) {
      setUploadProgress(prev => ({ ...prev, [progressKey]: 0 }));
    }
    setUploading(true);

    try {
      // Validate file
      if (!file.type.startsWith('image/')) {
        throw new Error('Please select an image file');
      }

      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        throw new Error('File size must be less than 10MB');
      }

      // Simulate progress for better UX
      if (progressKey) {
        const progressInterval = setInterval(() => {
          setUploadProgress(prev => {
            const current = prev[progressKey] || 0;
            if (current < 90) {
              return { ...prev, [progressKey]: current + 10 };
            }
            clearInterval(progressInterval);
            return prev;
          });
        }, 200);
      }

      const result = await portfolioApi.uploadImage(file);
      
      if (progressKey) {
        setUploadProgress(prev => ({ ...prev, [progressKey]: 100 }));
        setTimeout(() => {
          setUploadProgress(prev => {
            const newProgress = { ...prev };
            delete newProgress[progressKey];
            return newProgress;
          });
        }, 1000);
      }

      onSuccess(result.url);
    } catch (error) {
      console.error('Upload error:', error);
      alert(error instanceof Error ? error.message : 'Upload failed');
      
      if (progressKey) {
        setUploadProgress(prev => {
          const newProgress = { ...prev };
          delete newProgress[progressKey];
          return newProgress;
        });
      }
    } finally {
      setUploading(false);
    }
  };

  const handleInputChange = <T extends keyof PortfolioData>(
    section: T, 
    field: string, 
    value: any
  ) => {
    setFormData(prev => {
      const currentSection = prev[section];
      
      // Type guard to ensure we're working with an object
      if (typeof currentSection === 'object' && currentSection !== null && !Array.isArray(currentSection)) {
        return {
          ...prev,
          [section]: {
            ...currentSection,
            [field]: value
          }
        };
      }
      
      // Fallback for non-object sections (shouldn't happen with current data structure)
      return prev;
    });
  };

  const handleArrayAdd = (section: 'skills' | 'services' | 'portfolio' | 'testimonials', item: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: [...prev[section], item]
    }));
  };

  const handleArrayRemove = (section: 'skills' | 'services' | 'portfolio' | 'testimonials', index: number) => {
    setFormData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const portfolio = await portfolioApi.createPortfolio(formData);
      navigate(`/portfolio/${portfolio.id}`);
    } catch (error) {
      console.error('Error creating portfolio:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter skills based on search and exclude already selected ones
  const filteredSkills = predefinedSkills.filter(skill => 
    skill.toLowerCase().includes(skillSearch.toLowerCase()) && 
    !formData.skills.includes(skill)
  );

  // Check if search term is not in predefined skills and not already added
  const canAddCustomSkill = skillSearch.trim() && 
    !predefinedSkills.some(skill => skill.toLowerCase() === skillSearch.toLowerCase()) &&
    !formData.skills.some(skill => skill.toLowerCase() === skillSearch.toLowerCase());

  const handleAddSkill = (skill: string) => {
    if (skill && !formData.skills.includes(skill)) {
      handleArrayAdd('skills', skill);
      setSkillSearch('');
      setShowSkillDropdown(false);
    }
  };

  // File input component
  const FileUploadButton: React.FC<{
    onFileSelect: (file: File) => void;
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
    className?: string;
    children: React.ReactNode;
  }> = ({ onFileSelect, accept = "image/*", multiple = false, disabled = false, className = "", children }) => {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        if (multiple) {
          // Handle multiple files if needed
          onFileSelect(files[0]); // For now, just take the first file
        } else {
          onFileSelect(files[0]);
        }
      }
      // Reset the input value so the same file can be selected again
      e.target.value = '';
    };

    return (
      <label className={`cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileChange}
          disabled={disabled}
          className="hidden"
        />
        {children}
      </label>
    );
  };

  // Progress indicator component
  const ProgressIndicator: React.FC<{ progress: number; fileName?: string }> = ({ progress, fileName }) => (
    <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-blue-700">
          {fileName ? `Uploading ${fileName}...` : 'Uploading...'}
        </span>
        <span className="text-sm font-medium text-blue-700">{progress}%</span>
      </div>
      <div className="w-full bg-blue-200 rounded-full h-2">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );

  const renderSection = () => {
    switch (currentSection) {
      case 0: // Hero Section
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Hero Section</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.heroSection.name}
                  onChange={(e) => handleInputChange('heroSection', 'name', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="John Doe"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Professional Title *
                </label>
                <input
                  type="text"
                  value={formData.heroSection.title}
                  onChange={(e) => handleInputChange('heroSection', 'title', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="Full Stack Developer"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tagline
              </label>
              <input
                type="text"
                value={formData.heroSection.tagline}
                onChange={(e) => handleInputChange('heroSection', 'tagline', e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="Building amazing digital experiences"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Image
              </label>
              <div className="space-y-3">
                <div className="flex space-x-3">
                  <FileUploadButton
                    onFileSelect={(file) => handleFileUpload(file, (url) => {
                      handleInputChange('heroSection', 'profileImage', url);
                    }, 'hero-image')}
                    disabled={uploading}
                    className="px-4 py-3 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-xl transition-all flex items-center"
                  >
                    {uploading ? (
                      <Loader className="w-4 h-4 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                  </FileUploadButton>
                </div>
                
                {uploadProgress['hero-image'] !== undefined && (
                  <ProgressIndicator progress={uploadProgress['hero-image']} />
                )}
                
                {formData.heroSection.profileImage && (
                  <div className="relative inline-block">
                    <img
                      src={formData.heroSection.profileImage}
                      alt="Profile preview"
                      className="w-24 h-24 object-cover rounded-xl border border-gray-200"
                    />
                    <button
                      onClick={() => handleInputChange('heroSection', 'profileImage', '')}
                      className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );


      case 1: // About Me
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">About Me</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bio *
              </label>
              <textarea
                value={formData.aboutMe.bio}
                onChange={(e) => handleInputChange('aboutMe', 'bio', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                placeholder="Tell us about yourself, your experience, and what drives you..."
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={formData.aboutMe.email}
                  onChange={(e) => handleInputChange('aboutMe', 'email', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="john@example.com"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  value={formData.aboutMe.phone}
                  onChange={(e) => handleInputChange('aboutMe', 'phone', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <input
                type="text"
                value={formData.aboutMe.location}
                onChange={(e) => handleInputChange('aboutMe', 'location', e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="San Francisco, CA"
              />
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Social Links</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="url"
                  value={formData.aboutMe.socials.linkedin}
                  onChange={(e) => handleInputChange('aboutMe', 'socials', { ...formData.aboutMe.socials, linkedin: e.target.value })}
                  className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="LinkedIn URL"
                />
                <input
                  type="url"
                  value={formData.aboutMe.socials.twitter}
                  onChange={(e) => handleInputChange('aboutMe', 'socials', { ...formData.aboutMe.socials, twitter: e.target.value })}
                  className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="Twitter URL"
                />
                <input
                  type="url"
                  value={formData.aboutMe.socials.github}
                  onChange={(e) => handleInputChange('aboutMe', 'socials', { ...formData.aboutMe.socials, github: e.target.value })}
                  className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="GitHub URL"
                />
                <input
                  type="url"
                  value={formData.aboutMe.socials.website}
                  onChange={(e) => handleInputChange('aboutMe', 'socials', { ...formData.aboutMe.socials, website: e.target.value })}
                  className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="Website URL"
                />
              </div>
            </div>
          </div>
        );

      case 2: // Skills
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900">Skills</h2>
            </div>

            {/* Skill Search and Dropdown */}
            <div className="relative">
              <div className="relative">
                <input
                  type="text"
                  value={skillSearch}
                  onChange={(e) => {
                    setSkillSearch(e.target.value);
                    setShowSkillDropdown(true);
                  }}
                  onFocus={() => setShowSkillDropdown(true)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent pr-10"
                  placeholder="Search for skills or type to add custom skill..."
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              {/* Dropdown */}
              {showSkillDropdown && (skillSearch.length > 0 || filteredSkills.length > 0) && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                  {/* Custom skill option */}
                  {canAddCustomSkill && (
                    <button
                      onClick={() => handleAddSkill(skillSearch.trim())}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 flex items-center"
                    >
                      <Plus className="w-4 h-4 text-green-500 mr-2" />
                      <span className="text-gray-900">Add "<strong>{skillSearch.trim()}</strong>" as custom skill</span>
                    </button>
                  )}
                  
                  {/* Predefined skills */}
                  {filteredSkills.slice(0, 10).map((skill) => (
                    <button
                      key={skill}
                      onClick={() => handleAddSkill(skill)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0 text-gray-900"
                    >
                      {skill}
                    </button>
                  ))}
                  
                  {filteredSkills.length === 0 && !canAddCustomSkill && skillSearch && (
                    <div className="px-4 py-3 text-gray-500 text-center">
                      No matching skills found
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Selected Skills */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {formData.skills.map((skill, index) => (
                <div key={index} className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-xl px-3 py-2 hover:shadow-sm transition-all">
                  <span className="text-sm font-medium text-gray-900 truncate pr-2">{skill}</span>
                  <button
                    onClick={() => handleArrayRemove('skills', index)}
                    className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {formData.skills.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                  <Plus className="w-8 h-8 text-gray-400" />
                </div>
                <p>No skills added yet. Search and select skills from the dropdown above.</p>
              </div>
            )}

            {/* Click outside to close dropdown */}
            {showSkillDropdown && (
              <div 
                className="fixed inset-0 z-0" 
                onClick={() => setShowSkillDropdown(false)}
              />
            )}
          </div>
        );



      case 3: // Services
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900">Services</h2>
              <button
                onClick={() => handleArrayAdd('services', { title: '', description: '' })}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Add Service</span>
              </button>
            </div>

            <div className="space-y-4">
              {formData.services.map((service, index) => (
                <div key={index} className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Service {index + 1}</h3>
                    <button
                      onClick={() => handleArrayRemove('services', index)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={service.title}
                      onChange={(e) => {
                        const updatedServices = [...formData.services];
                        updatedServices[index] = { ...service, title: e.target.value };
                        setFormData(prev => ({ ...prev, services: updatedServices }));
                      }}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                      placeholder="Service Title"
                    />
                    <textarea
                      value={service.description}
                      onChange={(e) => {
                        const updatedServices = [...formData.services];
                        updatedServices[index] = { ...service, description: e.target.value };
                        setFormData(prev => ({ ...prev, services: updatedServices }));
                      }}
                      rows={3}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                      placeholder="Service Description"
                    />
                  </div>
                </div>
              ))}
            </div>

            {formData.services.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p>No services added yet. Click "Add Service" to get started.</p>
              </div>
            )}
          </div>
        );

      case 4: // Portfolio
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900">Portfolio Projects</h2>
              <button
                onClick={() => handleArrayAdd('portfolio', { title: '', image: '', description: '' })}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>

            <div className="space-y-6">
              {formData.portfolio.map((project, index) => (
                <div key={index} className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Project {index + 1}</h3>
                    <button
                      onClick={() => handleArrayRemove('portfolio', index)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) => {
                        const updatedProjects = [...formData.portfolio];
                        updatedProjects[index] = { ...project, title: e.target.value };
                        setFormData(prev => ({ ...prev, portfolio: updatedProjects }));
                      }}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                      placeholder="Project Title"
                    />
                    <input
                      type="url"
                      value={project.image}
                      onChange={(e) => {
                        const updatedProjects = [...formData.portfolio];
                        updatedProjects[index] = { ...project, image: e.target.value };
                        setFormData(prev => ({ ...prev, portfolio: updatedProjects }));
                      }}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                      placeholder="Project Image URL"
                    />
                    <textarea
                      value={project.description}
                      onChange={(e) => {
                        const updatedProjects = [...formData.portfolio];
                        updatedProjects[index] = { ...project, description: e.target.value };
                        setFormData(prev => ({ ...prev, portfolio: updatedProjects }));
                      }}
                      rows={3}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                      placeholder="Project Description"
                    />
                  </div>
                </div>
              ))}
            </div>

            {formData.portfolio.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p>No projects added yet. Click "Add Project" to get started.</p>
              </div>
            )}
          </div>
        );

      case 5: // Testimonials
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900">Testimonials</h2>
              <button
                onClick={() => handleArrayAdd('testimonials', { name: '', role: '', company: '', quote: '' })}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Add Testimonial</span>
              </button>
            </div>

            <div className="space-y-4">
              {formData.testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Testimonial {index + 1}</h3>
                    <button
                      onClick={() => handleArrayRemove('testimonials', index)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <textarea
                      value={testimonial.quote}
                      onChange={(e) => {
                        const updatedTestimonials = [...formData.testimonials];
                        updatedTestimonials[index] = { ...testimonial, quote: e.target.value };
                        setFormData(prev => ({ ...prev, testimonials: updatedTestimonials }));
                      }}
                      rows={3}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                      placeholder="Client Quote"
                    />
                    <div className="grid md:grid-cols-3 gap-4">
                      <input
                        type="text"
                        value={testimonial.name}
                        onChange={(e) => {
                          const updatedTestimonials = [...formData.testimonials];
                          updatedTestimonials[index] = { ...testimonial, name: e.target.value };
                          setFormData(prev => ({ ...prev, testimonials: updatedTestimonials }));
                        }}
                        className="px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                        placeholder="Client Name"
                      />
                      <input
                        type="text"
                        value={testimonial.role}
                        onChange={(e) => {
                          const updatedTestimonials = [...formData.testimonials];
                          updatedTestimonials[index] = { ...testimonial, role: e.target.value };
                          setFormData(prev => ({ ...prev, testimonials: updatedTestimonials }));
                        }}
                        className="px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                        placeholder="Role/Position"
                      />
                      <input
                        type="text"
                        value={testimonial.company}
                        onChange={(e) => {
                          const updatedTestimonials = [...formData.testimonials];
                          updatedTestimonials[index] = { ...testimonial, company: e.target.value };
                          setFormData(prev => ({ ...prev, testimonials: updatedTestimonials }));
                        }}
                        className="px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                        placeholder="Company"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {formData.testimonials.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p>No testimonials added yet. Click "Add Testimonial" to get started.</p>
              </div>
            )}
          </div>
        );

      case 6: // Blog
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Blog Section</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blog Title
              </label>
              <input
                type="text"
                value={formData.blog.title}
                onChange={(e) => handleInputChange('blog', 'title', e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="My Thoughts & Insights"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blog Summary
              </label>
              <textarea
                value={formData.blog.summary}
                onChange={(e) => handleInputChange('blog', 'summary', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                placeholder="Brief description of what you write about..."
              />
            </div>
          </div>
        );

      case 7: // Contact
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Contact Information</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Message
              </label>
              <textarea
                value={formData.contact.message}
                onChange={(e) => handleInputChange('contact', 'message', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                placeholder="Let's work together! Feel free to reach out..."
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={formData.contact.email}
                  onChange={(e) => handleInputChange('contact', 'email', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="contact@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Phone
                </label>
                <input
                  type="tel"
                  value={formData.contact.phone}
                  onChange={(e) => handleInputChange('contact', 'phone', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <button
          onClick={() => navigate('/templates')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-all mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Templates</span>
        </button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Create Your Portfolio
            </h1>
            <p className="text-gray-600">
              Template: {templateId === 'modern' ? 'Modern' : 'Creative'}
            </p>
          </div>
          
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex items-center space-x-2 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{loading ? 'Creating...' : 'Create Portfolio'}</span>
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {sections.map((section, index) => (
              <button
                key={index}
                onClick={() => setCurrentSection(index)}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all ${
                  currentSection === index
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {section}
              </button>
            ))}
          </nav>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-gray-100 p-8">
            {renderSection()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioForm;
