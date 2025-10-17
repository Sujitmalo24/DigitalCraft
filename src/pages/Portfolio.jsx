import { motion } from 'framer-motion'
import { useState } from 'react'
import { ExternalLink, Github, Filter, X } from 'lucide-react'

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const categories = ['All', 'Web Development', 'Mobile Apps', 'UI/UX Design', 'E-commerce', 'SaaS']

  const projects = [
    {
      id: 1,
      title: 'EcoCommerce Platform',
      category: 'E-commerce',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      description: 'A sustainable e-commerce platform with advanced filtering and eco-friendly product recommendations.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['300% increase in conversions', '50% reduction in bounce rate', '10k+ active users'],
      challenge: 'Creating an intuitive shopping experience while promoting sustainable choices.',
      solution: 'Implemented smart product recommendations and sustainability scoring system.'
    },
    {
      id: 2,
      title: 'FinTech Dashboard',
      category: 'SaaS',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      description: 'A comprehensive financial dashboard for investment tracking and portfolio management.',
      technologies: ['React', 'TypeScript', 'D3.js', 'Python'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['$2M+ assets under management', '99.9% uptime', '500+ active traders'],
      challenge: 'Real-time data visualization with complex financial calculations.',
      solution: 'Built scalable microservices architecture with WebSocket connections.'
    },
    {
      id: 3,
      title: 'HealthCare Mobile App',
      category: 'Mobile Apps',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop&crop=center',
      description: 'A telemedicine app connecting patients with healthcare providers for remote consultations.',
      technologies: ['React Native', 'Firebase', 'WebRTC', 'Node.js'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['50k+ downloads', '4.8/5 app store rating', '10k+ consultations'],
      challenge: 'Ensuring HIPAA compliance while maintaining user-friendly experience.',
      solution: 'Implemented end-to-end encryption and secure video calling features.'
    },
    {
      id: 4,
      title: 'Creative Agency Website',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
      description: 'A stunning portfolio website for a creative agency with interactive animations.',
      technologies: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Sanity'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['200% increase in inquiries', '40% longer session duration', '95% client satisfaction'],
      challenge: 'Balancing visual impact with performance and accessibility.',
      solution: 'Optimized animations and implemented progressive loading techniques.'
    },
    {
      id: 5,
      title: 'Food Delivery App UI',
      category: 'UI/UX Design',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop&crop=center',
      description: 'Modern UI/UX design for a food delivery application with intuitive ordering flow.',
      technologies: ['Figma', 'Principle', 'Adobe XD', 'Sketch'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['60% faster ordering process', '25% increase in repeat orders', '4.9/5 user rating'],
      challenge: 'Simplifying complex ordering process while maintaining visual appeal.',
      solution: 'Created streamlined user journey with smart defaults and visual hierarchy.'
    },
    {
      id: 6,
      title: 'Learning Management System',
      category: 'SaaS',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
      description: 'A comprehensive LMS platform for online education with interactive features.',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'AWS'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['100k+ students enrolled', '95% course completion rate', '500+ courses'],
      challenge: 'Scaling platform to handle thousands of concurrent users.',
      solution: 'Implemented CDN, caching strategies, and microservices architecture.'
    }
  ]

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-16"
    >
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Portfolio</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Explore our latest projects and see how we've helped businesses transform their digital presence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${selectedCategory === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-700 border border-gray-200 shadow-sm'
                  }`}
              >
                <Filter className="w-4 h-4 inline mr-2" />
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProject(project)}
                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-blue-300 hover:shadow-xl transition-all duration-300 cursor-pointer shadow-lg"
              >
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(project.liveUrl, '_blank');
                        }}
                        className="w-10 h-10 bg-blue-500 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors shadow-lg"
                      >
                        <ExternalLink className="w-5 h-5 text-white" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(project.githubUrl, '_blank');
                        }}
                        className="w-10 h-10 bg-purple-500 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors shadow-lg"
                      >
                        <Github className="w-5 h-5 text-white" />
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full border border-blue-200">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded border border-gray-200"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded border border-gray-200">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-gray-200 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            {/* Modal Header */}
            <div className="relative">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-64 object-cover rounded-t-3xl"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors z-10 shadow-lg border border-gray-200"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    {selectedProject.title}
                  </h2>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-full border border-blue-200">
                    {selectedProject.category}
                  </span>
                </div>
                <div className="flex space-x-3">
                  <motion.a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </motion.a>
                  <motion.a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center space-x-2 bg-gray-100 border border-gray-300 text-gray-700 px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                  </motion.a>
                </div>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                {selectedProject.description}
              </p>

              {/* Technologies */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Technologies Used</h3>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gray-100 border border-gray-200 text-gray-700 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Challenge & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Challenge</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Solution</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              {/* Results */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Results</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {selectedProject.results.map((result, index) => (
                    <div
                      key={index}
                      className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center"
                    >
                      <div className="text-blue-700 font-semibold">
                        {result}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default Portfolio