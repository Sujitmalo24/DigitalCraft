import { motion } from 'framer-motion'
import { ArrowRight, Play, Star, Award, Users, Zap, CheckCircle, TrendingUp } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const Hero = () => {
  const { isDark } = useTheme()

  const features = [
    { icon: Zap, text: 'Lightning Fast Delivery' },
    { icon: Award, text: 'Award-Winning Design' },
    { icon: Users, text: '24/7 Expert Support' },
    { icon: TrendingUp, text: 'Proven ROI Growth' }
  ]

  const testimonials = [
    { name: 'Sarah Johnson', role: 'CEO, TechStart', rating: 5, text: 'Exceptional work and results!' },
    { name: 'Mike Chen', role: 'Founder, GrowthCo', rating: 5, text: 'Transformed our business completely.' },
    { name: 'Lisa Rodriguez', role: 'CMO, InnovateLab', rating: 5, text: 'Professional and innovative team.' }
  ]

  return (
    <section className={`relative min-h-screen flex items-center justify-center overflow-hidden ${isDark ? 'bg-dark-900' : 'bg-gradient-to-br from-light-50 to-light-100'
      }`}>
      {/* Enhanced Background */}
      <div className="absolute inset-0">
        {/* Gradient Background */}
        <div className={`absolute inset-0 ${isDark
          ? 'bg-gradient-to-br from-dark-900 via-primary-900/10 to-secondary-900/10'
          : 'bg-gradient-to-br from-light-50 via-primary-50 to-secondary-50'
          }`} />

        {/* Animated Geometric Shapes */}
        <div className={`absolute top-20 left-10 w-80 h-80 rounded-full blur-3xl animate-float ${isDark
          ? 'bg-gradient-to-r from-primary-500/5 to-secondary-500/5'
          : 'bg-gradient-to-r from-primary-500/10 to-secondary-500/10'
          }`} />
        <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl animate-float ${isDark
          ? 'bg-gradient-to-r from-secondary-500/5 to-primary-500/5'
          : 'bg-gradient-to-r from-secondary-500/10 to-primary-500/10'
          }`} style={{ animationDelay: '2s' }} />
        <div className={`absolute top-1/2 left-1/4 w-64 h-64 rounded-full blur-2xl animate-float ${isDark
          ? 'bg-gradient-to-r from-primary-400/3 to-secondary-400/3'
          : 'bg-gradient-to-r from-primary-400/8 to-secondary-400/8'
          }`} style={{ animationDelay: '4s' }} />

        {/* Grid Pattern */}
        <div className={`absolute inset-0 ${isDark ? 'opacity-5' : 'opacity-10'}`}>
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, ${isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)'
              } 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen py-20">
          {/* Left Column - Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 border border-primary-400/20 rounded-full px-4 py-2 text-sm"
            >
              <Star className="w-4 h-4 text-primary-400" />
              <span className="text-primary-400 font-medium">Trusted by 500+ Companies</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className={`block mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Transform Your</span>
              <span className={`block mb-2 font-bold ${isDark ? 'text-primary-400' : 'text-primary-500'}`}>
                Digital Vision
              </span>
              <span className={`block ${isDark ? 'text-white' : 'text-gray-900'}`}>Into Reality</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className={`text-xl md:text-2xl leading-relaxed max-w-2xl ${isDark ? 'text-gray-300' : 'text-gray-600'
                }`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              We craft exceptional digital experiences that drive growth, engage audiences,
              and deliver measurable results for ambitious businesses ready to scale.
            </motion.p>

            {/* Feature List */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-4 h-4 text-primary-400" />
                  </div>
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{feature.text}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span className="text-white font-semibold">Start Your Project</span>
                <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`group flex items-center justify-center space-x-3 transition-colors px-8 py-4 border rounded-xl backdrop-blur-sm ${isDark
                  ? 'text-white hover:text-primary-400 border-white/20 hover:border-primary-400/50'
                  : 'text-gray-700 hover:text-primary-500 border-gray-300 hover:border-primary-400/50'
                  }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center group-hover:bg-primary-500/20 transition-colors ${isDark ? 'bg-white/10' : 'bg-gray-100'
                  }`}>
                  <Play className="w-4 h-4 ml-0.5" />
                </div>
                <span className="font-medium">Watch Demo</span>
              </motion.button>
            </motion.div>


          </motion.div>

          {/* Right Column - Visual Elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Main Card */}
            <div className={`relative backdrop-blur-xl border rounded-3xl p-8 md:p-10 shadow-2xl overflow-hidden ${isDark
              ? 'bg-gradient-to-br from-dark-800/80 to-dark-700/80 border-white/10'
              : 'bg-gradient-to-br from-white/95 to-gray-50/95 border-gray-200/30'
              }`}>

              {/* Subtle Background Accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary-500/5 to-transparent rounded-bl-3xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-secondary-500/5 to-transparent rounded-tr-3xl"></div>

              {/* Performance Metrics */}
              <div className="relative z-10 mb-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Performance Metrics
                  </h3>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${isDark
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-green-500/10 text-green-600'
                    }`}>
                    Live Data
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {[
                    {
                      number: '500+',
                      label: 'Projects Delivered',
                      trend: '+12%',
                      icon: TrendingUp,
                      color: 'primary'
                    },
                    {
                      number: '98%',
                      label: 'Client Satisfaction',
                      trend: '+5%',
                      icon: Award,
                      color: 'secondary'
                    },
                    {
                      number: '24/7',
                      label: 'Support Available',
                      trend: 'Always',
                      icon: Users,
                      color: 'primary'
                    },
                    {
                      number: '5+',
                      label: 'Years Experience',
                      trend: 'Growing',
                      icon: Zap,
                      color: 'secondary'
                    }
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      className={`relative p-6 rounded-2xl border backdrop-blur-sm ${isDark
                        ? 'bg-dark-800/50 border-white/5 hover:bg-dark-800/70 hover:border-white/10'
                        : 'bg-white/80 border-gray-200/30 hover:bg-white/95 hover:border-gray-300/50'
                        } transition-all duration-300 group`}
                      whileHover={{ scale: 1.02, y: -2 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color === 'primary'
                            ? 'bg-primary-500/10 text-primary-500'
                            : 'bg-secondary-500/10 text-secondary-500'
                          }`}>
                          <stat.icon className="w-5 h-5" />
                        </div>
                        <div className={`text-xs font-medium px-2 py-1 rounded-full ${isDark ? 'bg-green-500/20 text-green-400' : 'bg-green-500/10 text-green-600'
                          }`}>
                          {stat.trend}
                        </div>
                      </div>

                      <div className={`text-3xl font-bold mb-1 ${stat.color === 'primary' ? 'text-primary-500' : 'text-secondary-500'
                        }`}>
                        {stat.number}
                      </div>

                      <div className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Client Testimonials */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Client Testimonials
                  </h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span className={`text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                      4.9/5
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {testimonials.map((testimonial, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + index * 0.1 }}
                      className={`rounded-2xl p-6 border backdrop-blur-sm ${isDark
                        ? 'bg-dark-800/40 border-white/5 hover:bg-dark-800/60'
                        : 'bg-white/70 border-gray-200/30 hover:bg-white/90'
                        } transition-all duration-300 hover:shadow-lg group`}
                    >
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                          {testimonial.name.charAt(0)}
                        </div>

                        <div className="flex-1">
                          <div className={`font-semibold text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {testimonial.name}
                          </div>
                          <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            {testimonial.role}
                          </div>
                        </div>

                        <div className="flex space-x-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </div>

                      <blockquote className={`text-base leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        "{testimonial.text}"
                      </blockquote>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center shadow-lg"
            >
              <CheckCircle className="w-6 h-6 text-white" />
            </motion.div>

            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-secondary-500/20 to-primary-500/20 rounded-2xl backdrop-blur-sm border border-white/10 flex items-center justify-center"
            >
              <TrendingUp className="w-8 h-8 text-primary-400" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Scroll to explore</div>
        <div className={`w-6 h-10 border-2 rounded-full flex justify-center ${isDark ? 'border-white/20' : 'border-gray-300'
          }`}>
          <motion.div
            className="w-1 h-3 bg-gradient-to-b from-primary-400 to-secondary-400 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero