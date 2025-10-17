import { motion } from 'framer-motion'
import { useState } from 'react'
import React from 'react'
import { Code, Smartphone, Palette, TrendingUp, Shield, Zap, ArrowRight, CheckCircle, Star, Users, Clock, Award } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const Services = () => {
  const [activeService, setActiveService] = useState(0)
  const { isDark } = useTheme()

  const services = [
    {
      icon: Code,
      title: 'Web Development',
      subtitle: 'Custom websites & web applications',
      description: 'We create powerful, scalable web solutions that drive business growth and deliver exceptional user experiences across all platforms.',
      features: [
        'Custom Website Development',
        'E-commerce Solutions',
        'Web Application Development',
        'API Development & Integration',
        'Performance Optimization',
        'SEO Implementation'
      ],
      technologies: ['React', 'Next.js', 'Node.js', 'Python', 'AWS', 'MongoDB'],
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/10 to-cyan-500/10',
      projects: '200+',
      timeline: '4-12 weeks',
      rating: '4.9',
      clients: '150+'
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      subtitle: 'Native & cross-platform apps',
      description: 'Build engaging mobile applications that connect with your audience and provide seamless experiences across all devices.',
      features: [
        'iOS App Development',
        'Android App Development',
        'Cross-platform Solutions',
        'App Store Optimization',
        'Push Notifications',
        'Offline Functionality'
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Redux'],
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/10 to-pink-500/10',
      projects: '150+',
      timeline: '6-16 weeks',
      rating: '4.8',
      clients: '120+'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      subtitle: 'Beautiful, intuitive interfaces',
      description: 'Create stunning designs that not only look amazing but also convert visitors into customers through strategic user experience.',
      features: [
        'User Research & Analysis',
        'Wireframing & Prototyping',
        'Visual Design',
        'Interaction Design',
        'Usability Testing',
        'Design Systems'
      ],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'Principle', 'InVision', 'Framer'],
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-500/10 to-emerald-500/10',
      projects: '300+',
      timeline: '2-8 weeks',
      rating: '4.9',
      clients: '200+'
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      subtitle: 'Data-driven growth strategies',
      description: 'Amplify your brand reach and drive measurable growth through strategic digital marketing campaigns and optimization.',
      features: [
        'SEO & Content Strategy',
        'Social Media Marketing',
        'Pay-Per-Click Advertising',
        'Email Marketing',
        'Analytics & Reporting',
        'Conversion Optimization'
      ],
      technologies: ['Google Ads', 'Facebook Ads', 'Google Analytics', 'HubSpot', 'Mailchimp', 'SEMrush'],
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-500/10 to-red-500/10',
      projects: '100+',
      timeline: '2-6 weeks',
      rating: '4.7',
      clients: '80+'
    },
    {
      icon: Shield,
      title: 'Security & Performance',
      subtitle: 'Enterprise-grade protection',
      description: 'Ensure your digital assets are secure, fast, and reliable with our comprehensive security and performance optimization services.',
      features: [
        'Security Audits',
        'Performance Optimization',
        'SSL Implementation',
        'Backup Solutions',
        'Monitoring & Alerts',
        'Compliance Management'
      ],
      technologies: ['AWS Security', 'Cloudflare', 'Let\'s Encrypt', 'New Relic', 'DataDog', 'Terraform'],
      gradient: 'from-indigo-500 to-purple-500',
      bgGradient: 'from-indigo-500/10 to-purple-500/10',
      projects: '80+',
      timeline: '1-4 weeks',
      rating: '4.9',
      clients: '60+'
    },
    {
      icon: Zap,
      title: 'Automation',
      subtitle: 'Streamline your workflows',
      description: 'Automate repetitive tasks and optimize your business processes with intelligent automation solutions that save time and resources.',
      features: [
        'Workflow Automation',
        'API Integrations',
        'Data Processing',
        'Reporting Automation',
        'Customer Journey Automation',
        'DevOps & CI/CD'
      ],
      technologies: ['Zapier', 'Microsoft Power Automate', 'Jenkins', 'Docker', 'Kubernetes', 'GitHub Actions'],
      gradient: 'from-yellow-500 to-orange-500',
      bgGradient: 'from-yellow-500/10 to-orange-500/10',
      projects: '120+',
      timeline: '2-8 weeks',
      rating: '4.8',
      clients: '90+'
    }
  ]

  return (
    <div className={`min-h-screen ${isDark ? 'bg-dark-900' : 'bg-light-50'}`}>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Enhanced Background */}
        <div className="absolute inset-0">
          <div className={`absolute inset-0 ${isDark
            ? 'bg-gradient-to-br from-dark-900 via-primary-900/5 to-secondary-900/5'
            : 'bg-gradient-to-br from-light-50 via-primary-50/30 to-secondary-50/30'
            }`}></div>

          {/* Animated Background Elements */}
          <div className={`absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl animate-float ${isDark ? 'bg-primary-500/5' : 'bg-primary-500/10'
            }`}></div>
          <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl animate-float ${isDark ? 'bg-secondary-500/5' : 'bg-secondary-500/10'
            }`} style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium mb-8 ${isDark
                ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
                : 'bg-primary-500/10 text-primary-600 border border-primary-500/20'
                }`}
            >
              <Zap className="w-4 h-4" />
              <span>Professional Digital Solutions</span>
            </motion.div>

            <h1 className={`text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'
              }`}>
              Our <span className="text-primary-600 dark:text-primary-400">Services</span>
            </h1>

            <p className={`text-xl md:text-2xl max-w-4xl mx-auto mb-16 leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
              Comprehensive digital solutions designed to transform your business,
              engage your audience, and drive measurable growth.
            </p>

            {/* Enhanced Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {[
                { number: '500+', label: 'Projects Delivered', icon: TrendingUp, color: 'primary' },
                { number: '98%', label: 'Client Satisfaction', icon: Star, color: 'secondary' },
                { number: '24/7', label: 'Support Available', icon: Shield, color: 'primary' },
                { number: '5+', label: 'Years Experience', icon: Award, color: 'secondary' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className={`relative p-6 rounded-2xl backdrop-blur-sm border ${isDark
                    ? 'bg-dark-800/40 border-white/10 hover:bg-dark-800/60'
                    : 'bg-white/80 border-gray-200/50 hover:bg-white/95'
                    } transition-all duration-300 group hover:shadow-lg`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${stat.color === 'primary'
                    ? 'bg-primary-500/10 text-primary-500'
                    : 'bg-secondary-500/10 text-secondary-500'
                    }`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className={`text-3xl font-bold mb-2 ${stat.color === 'primary' ? 'text-primary-500' : 'text-secondary-500'
                    }`}>
                    {stat.number}
                  </div>
                  <div className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Navigation */}
      <section className={`py-6 sticky top-16 z-40 backdrop-blur-xl border-b ${isDark
        ? 'bg-dark-800/90 border-white/10'
        : 'bg-white/95 border-gray-200/50'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveService(index)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative flex items-center space-x-3 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${activeService === index
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg border-2 border-blue-600'
                  : isDark
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white border-2 border-gray-700 hover:border-gray-600'
                    : 'bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900 border-2 border-gray-200 hover:border-gray-300 shadow-sm'
                  }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${activeService === index
                  ? 'bg-white/20'
                  : isDark
                    ? 'bg-primary-500/10'
                    : 'bg-primary-500/10'
                  }`}>
                  {React.createElement(service.icon, {
                    className: `w-4 h-4 ${activeService === index
                      ? 'text-white'
                      : 'text-primary-500'
                      }`
                  })}
                </div>
                <span className="text-xs sm:text-sm">{service.title}</span>

                {/* Active indicator */}
                {activeService === index && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Active Service Details */}
      <section className={`py-16 ${isDark ? 'bg-dark-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            key={activeService}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-12"
          >
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Service Header */}
              <div className="flex items-start space-x-6">
                <div className={`w-20 h-20 bg-gradient-to-r ${services[activeService].gradient} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                  {React.createElement(services[activeService].icon, { className: "w-10 h-10 text-white" })}
                </div>
                <div className="flex-1">
                  <h2 className={`text-4xl font-display font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                    {services[activeService].title}
                  </h2>
                  <p className="text-xl text-primary-400 font-medium mb-4">
                    {services[activeService].subtitle}
                  </p>
                  <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                    {services[activeService].description}
                  </p>
                </div>
              </div>

              {/* Features Grid */}
              <div className={`rounded-2xl p-8 border ${isDark
                ? 'bg-dark-800/30 border-white/5'
                : 'bg-gray-50 border-gray-200'
                }`}>
                <h3 className={`text-2xl font-semibold mb-6 ${isDark ? 'text-white' : 'text-gray-900'
                  }`}>What's Included</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services[activeService].features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${isDark
                        ? 'hover:bg-dark-700/30'
                        : 'hover:bg-white'
                        }`}
                    >
                      <CheckCircle className="w-5 h-5 text-primary-400 flex-shrink-0" />
                      <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className={`rounded-2xl p-8 border ${isDark
                ? 'bg-dark-800/30 border-white/5'
                : 'bg-gray-50 border-gray-200'
                }`}>
                <h3 className={`text-2xl font-semibold mb-6 ${isDark ? 'text-white' : 'text-gray-900'
                  }`}>Technologies & Tools</h3>
                <div className="flex flex-wrap gap-3">
                  {services[activeService].technologies.map((tech, index) => (
                    <span
                      key={index}
                      className={`px-4 py-2 border rounded-lg text-sm transition-colors ${isDark
                        ? 'bg-gradient-to-r from-dark-700 to-dark-600 border-white/10 text-gray-300 hover:border-primary-400/30'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-primary-400/50'
                        }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Service Stats */}
              <div className={`bg-gradient-to-br ${services[activeService].bgGradient} rounded-2xl p-8 border ${isDark ? 'border-white/10' : 'border-gray-200'
                }`}>
                <h3 className={`text-xl font-semibold mb-6 ${isDark ? 'text-white' : 'text-gray-900'
                  }`}>Service Overview</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center">
                        <Star className="w-5 h-5 text-primary-400" />
                      </div>
                      <div>
                        <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'
                          }`}>{services[activeService].rating}</div>
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'
                          }`}>Rating</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-secondary-500/20 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-secondary-400" />
                      </div>
                      <div>
                        <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'
                          }`}>{services[activeService].clients}</div>
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'
                          }`}>Happy Clients</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center">
                        <Clock className="w-5 h-5 text-primary-400" />
                      </div>
                      <div>
                        <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'
                          }`}>{services[activeService].timeline}</div>
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'
                          }`}>Timeline</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Card */}
              <div className={`bg-gradient-to-br from-primary-500/10 to-secondary-500/10 rounded-2xl p-8 border text-center ${isDark ? 'border-white/10' : 'border-gray-200'
                }`}>
                <h3 className={`text-xl font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'
                  }`}>Ready to Start?</h3>
                <p className={`mb-6 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                  Get a free consultation and detailed project proposal.
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-lg font-semibold flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all duration-300 border-0 outline-none"
                  style={{ display: 'flex', visibility: 'visible' }}
                >
                  <span className="text-white font-semibold">Get Started</span>
                  <ArrowRight className="w-5 h-5 text-white" />
                </motion.button>
                <div className={`mt-4 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                  Free consultation • No commitment required
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* All Services Grid */}
      <section className={`py-20 ${isDark ? 'bg-dark-800/20' : 'bg-gray-50'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl font-display font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'
              }`}>
              All <span className="text-primary-500 font-bold">Services</span>
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
              Comprehensive solutions for every aspect of your digital presence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => setActiveService(index)}
                className={`group relative backdrop-blur-sm border rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:shadow-xl ${isDark
                  ? `bg-dark-800/40 ${activeService === index
                    ? 'border-primary-400/50 shadow-lg shadow-primary-500/10'
                    : 'border-white/10 hover:border-white/20'
                  }`
                  : `bg-white ${activeService === index
                    ? 'border-primary-400/50 shadow-lg shadow-primary-500/10'
                    : 'border-gray-200 hover:border-gray-300'
                  }`
                  }`}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {React.createElement(service.icon, { className: "w-8 h-8 text-white" })}
                </div>

                <h3 className={`text-xl font-semibold mb-3 group-hover:text-primary-400 transition-colors ${isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                  {service.title}
                </h3>
                <p className="text-primary-400 font-medium mb-4 text-sm">
                  {service.subtitle}
                </p>
                <p className={`text-sm leading-relaxed mb-6 line-clamp-3 ${isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                  {service.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className={`flex items-center space-x-4 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                    <span>{service.projects} Projects</span>
                    <span>•</span>
                    <span>{service.rating}★</span>
                  </div>
                  <ArrowRight className={`w-5 h-5 group-hover:text-primary-400 group-hover:translate-x-1 transition-all ${isDark ? 'text-gray-400' : 'text-gray-500'
                    }`} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services