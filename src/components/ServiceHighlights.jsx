import { motion } from 'framer-motion'
import { Code, Smartphone, Palette, TrendingUp, Shield, Zap, ArrowRight, CheckCircle } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const ServiceHighlights = () => {
  const { isDark } = useTheme()

  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies and best practices.',
      features: ['React & Next.js', 'Node.js Backend', 'Database Integration', 'API Development'],
      gradient: 'from-blue-500 to-cyan-500',
      shadowColor: 'shadow-blue-500/20'
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile apps for iOS and Android with seamless performance.',
      features: ['React Native', 'Flutter', 'App Store Optimization', 'Push Notifications'],
      gradient: 'from-purple-500 to-pink-500',
      shadowColor: 'shadow-purple-500/20'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive designs that convert visitors into customers and enhance user satisfaction.',
      features: ['User Research', 'Prototyping', 'Design Systems', 'Accessibility'],
      gradient: 'from-green-500 to-emerald-500',
      shadowColor: 'shadow-green-500/20'
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'Data-driven marketing strategies to grow your business and reach your target audience.',
      features: ['SEO Optimization', 'Social Media', 'Analytics', 'Content Strategy'],
      gradient: 'from-orange-500 to-red-500',
      shadowColor: 'shadow-orange-500/20'
    },
    {
      icon: Shield,
      title: 'Security & Performance',
      description: 'Enterprise-grade security and performance optimization for reliable, fast applications.',
      features: ['Security Audits', 'Performance Tuning', 'Monitoring', 'SSL Certificates'],
      gradient: 'from-indigo-500 to-purple-500',
      shadowColor: 'shadow-indigo-500/20'
    },
    {
      icon: Zap,
      title: 'Automation',
      description: 'Streamline workflows with intelligent automation solutions that save time and reduce errors.',
      features: ['Process Automation', 'API Integration', 'DevOps', 'CI/CD Pipelines'],
      gradient: 'from-yellow-500 to-orange-500',
      shadowColor: 'shadow-yellow-500/20'
    }
  ]

  return (
    <section className={`py-24 ${isDark ? 'bg-dark-800/50' : 'bg-gray-50'} relative overflow-hidden`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-secondary-500/10"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-4"
          >
            <span className={`px-4 py-2 rounded-full text-sm font-medium ${isDark ? 'bg-primary-500/10 text-primary-300 border border-primary-500/20' : 'bg-primary-50 text-primary-600 border border-primary-200'
              }`}>
              What We Offer
            </span>
          </motion.div>

          <h2 className={`text-4xl md:text-6xl font-display font-bold mb-6 leading-tight ${isDark ? 'text-white' : 'text-gray-900'
            }`}>
            Our <span className="text-primary-500 font-extrabold">Services</span>
          </h2>

          <p className={`text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
            Comprehensive digital solutions designed to transform your business and drive sustainable growth through innovation.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: "easeOut"
              }}
              whileHover={{
                y: -12,
                scale: 1.03,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className={`group relative rounded-3xl p-8 transition-all duration-500 cursor-pointer overflow-hidden ${isDark
                ? 'bg-dark-700/60 border border-white/10 hover:border-white/30 backdrop-blur-sm'
                : 'bg-white/80 border border-gray-200 hover:border-gray-300 shadow-lg hover:shadow-2xl backdrop-blur-sm'
                }`}
            >
              {/* Animated Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-[0.03] transition-all duration-500`}></div>

              {/* Floating Particles Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className={`absolute top-4 right-4 w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full animate-pulse`}></div>
                <div className={`absolute bottom-6 left-6 w-1 h-1 bg-gradient-to-r ${service.gradient} rounded-full animate-pulse delay-300`}></div>
              </div>

              {/* Service Icon */}
              <motion.div
                className={`relative w-18 h-18 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center mb-8 group-hover:shadow-lg ${service.shadowColor} transition-all duration-300`}
                whileHover={{
                  scale: 1.1,
                  rotate: [0, -5, 5, 0],
                  transition: { duration: 0.4 }
                }}
              >
                <service.icon className="w-9 h-9 text-white" />

                {/* Icon Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
              </motion.div>

              {/* Service Content */}
              <div className="relative z-10">
                <h3 className={`text-2xl font-bold mb-4 group-hover:text-primary-400 transition-colors duration-300 ${isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                  {service.title}
                </h3>

                <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                  {service.description}
                </p>

                {/* Enhanced Features List */}
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: (index * 0.1) + (featureIndex * 0.1) + 0.3
                      }}
                      className={`flex items-center space-x-3 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'
                        }`}
                    >
                      <CheckCircle className="w-4 h-4 text-primary-400 flex-shrink-0" />
                      <span className="font-medium">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Enhanced Learn More Link */}
                <motion.div
                  className="flex items-center justify-between pt-4 border-t border-gray-200/20"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center space-x-3 text-primary-400 font-semibold text-base group-hover:text-primary-300 transition-colors duration-300">
                    <span>Learn More</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>

                  {/* Service Number */}
                  <div className={`text-xs font-bold px-3 py-1 rounded-full ${isDark ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'
                    }`}>
                    0{index + 1}
                  </div>
                </motion.div>
              </div>

              {/* Enhanced Hover Border Effect */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl`}></div>
            </motion.div>
          ))}
        </div>

        {/* Enhanced CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-20"
        >
          <div className={`relative mx-auto max-w-4xl p-10 rounded-3xl ${isDark
            ? 'bg-gradient-to-br from-dark-700/80 to-dark-800/80 border border-white/20 shadow-2xl shadow-primary-500/10'
            : 'bg-gradient-to-br from-white/90 to-gray-50/90 border border-gray-200/50 shadow-2xl shadow-gray-900/10'
            } backdrop-blur-lg`}>

            {/* Background decoration */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <div className={`absolute top-0 left-0 w-full h-full ${isDark
                ? 'bg-gradient-to-br from-primary-500/5 via-transparent to-secondary-500/5'
                : 'bg-gradient-to-br from-primary-50/50 via-transparent to-secondary-50/50'
                }`}></div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="relative z-10 mb-8"
            >
              <h3 className={`text-3xl md:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'
                }`}>
                Ready to Get Started?
              </h3>
              <p className={`text-xl max-w-2xl mx-auto leading-relaxed ${isDark ? 'text-gray-200' : 'text-gray-700'
                }`}>
                Let's discuss how we can help transform your business with our expert solutions
              </p>
            </motion.div>

            <div className="relative z-10 flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: isDark
                    ? "0 25px 50px rgba(59, 130, 246, 0.4)"
                    : "0 25px 50px rgba(59, 130, 246, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                className="relative bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-12 py-5 rounded-2xl font-bold text-lg transition-all duration-300 overflow-hidden group shadow-2xl border-2 border-white/20 hover:border-white/40"
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #d946ef 100%)',
                  boxShadow: '0 10px 30px rgba(14, 165, 233, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1)'
                }}
              >
                <span className="relative z-10 flex items-center space-x-3 text-white font-bold">
                  <span>View All Services</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Enhanced glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-secondary-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300"></div>
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: isDark
                    ? "0 15px 30px rgba(255, 255, 255, 0.1)"
                    : "0 15px 30px rgba(0, 0, 0, 0.1)"
                }}
                whileTap={{ scale: 0.95 }}
                className={`px-12 py-5 rounded-2xl font-bold text-lg border-2 transition-all duration-300 shadow-lg ${isDark
                  ? 'border-white/30 text-white hover:border-white/50 hover:bg-white/10 bg-white/5'
                  : 'border-gray-400 text-gray-800 hover:border-gray-600 hover:bg-gray-100 bg-white/80'
                  }`}
              >
                Get Free Consultation
              </motion.button>
            </div>

            {/* Additional trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="relative z-10 mt-8 pt-6 border-t border-opacity-20 border-gray-400"
            >
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                ✓ Free consultation • ✓ No commitment required • ✓ Expert guidance
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ServiceHighlights