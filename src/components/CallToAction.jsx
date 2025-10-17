import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Star, Zap, Shield, Clock } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const CallToAction = () => {
  const { isDark } = useTheme()

  const benefits = [
    { icon: Zap, text: 'Fast 48-hour response time' },
    { icon: Shield, text: 'Money-back guarantee' },
    { icon: Clock, text: 'On-time delivery promise' },
    { icon: Star, text: 'Dedicated project manager' }
  ]

  return (
    <section className={`py-20 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA Section */}
        <div className={`relative rounded-3xl p-8 md:p-12 lg:p-16 overflow-hidden ${isDark
          ? 'bg-gradient-to-br from-dark-800 via-dark-700 to-dark-800 border border-white/20 shadow-2xl'
          : 'bg-gradient-to-br from-white via-gray-50 to-white border border-gray-200 shadow-xl'
          }`}>
          {/* Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-60 ${isDark
              ? 'bg-gradient-to-br from-primary-500/20 to-secondary-500/20'
              : 'bg-gradient-to-br from-primary-100/50 to-secondary-100/50'
              }`}></div>
            <div className={`absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-60 ${isDark
              ? 'bg-gradient-to-tr from-secondary-500/20 to-primary-500/20'
              : 'bg-gradient-to-tr from-secondary-100/50 to-primary-100/50'
              }`}></div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Badge */}
              <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 ${isDark
                ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white border border-primary-400/50 shadow-lg shadow-primary-500/25'
                : 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white border border-primary-700/30 shadow-lg shadow-primary-600/25'
                }`}>
                <Star className="w-4 h-4 fill-current text-yellow-300" />
                <span className="font-semibold">Ready to get started?</span>
              </div>

              {/* Headline */}
              <h2 className={`text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight ${isDark ? 'text-white' : 'text-gray-900'
                }`}>
                Let's Build Something
                <span className={`block ${isDark ? 'text-primary-300' : 'text-primary-600'}`}>
                  Amazing Together
                </span>
              </h2>

              {/* Description */}
              <p className={`text-xl leading-relaxed mb-8 ${isDark ? 'text-gray-100' : 'text-gray-800'
                }`}>
                Transform your ideas into reality with our expert team. Get a free consultation
                and discover how we can help your business grow.
              </p>

              {/* Benefits List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDark
                      ? 'bg-gradient-to-r from-primary-400/40 to-secondary-400/40 border border-primary-300/30'
                      : 'bg-gradient-to-r from-primary-100 to-secondary-100 border border-primary-200'
                      }`}>
                      <benefit.icon className={`w-5 h-5 ${isDark ? 'text-primary-200' : 'text-primary-700'
                        }`} />
                    </div>
                    <span className={`text-sm font-semibold ${isDark ? 'text-gray-100' : 'text-gray-800'
                      }`}>
                      {benefit.text}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2 hover:shadow-2xl hover:shadow-primary-500/30 transition-all duration-300 shadow-lg hover:bg-primary-700"
                  style={{ backgroundColor: '#0284c7', color: '#ffffff' }}
                >
                  <span style={{ color: '#ffffff' }}>Start Your Project</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" style={{ color: '#ffffff' }} />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`px-8 py-4 rounded-xl font-semibold text-lg border-2 transition-all duration-300 ${isDark
                    ? 'border-white/40 text-white hover:border-white/60 hover:bg-white/10 shadow-lg'
                    : 'border-gray-500 text-gray-900 hover:border-primary-500 hover:bg-primary-50 shadow-lg'
                    }`}
                >
                  Schedule Consultation
                </motion.button>
              </div>
            </motion.div>

            {/* Right Column - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`rounded-2xl p-8 ${isDark
                ? 'bg-dark-700/90 border border-white/30 shadow-2xl backdrop-blur-sm'
                : 'bg-white border border-gray-200 shadow-xl'
                }`}
            >
              <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'
                }`}>
                Get Your Free Quote
              </h3>

              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${isDark
                      ? 'bg-dark-600 border-white/30 text-white placeholder-gray-200'
                      : 'bg-white border-gray-400 text-gray-900 placeholder-gray-600'
                      }`}
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${isDark
                      ? 'bg-dark-600 border-white/30 text-white placeholder-gray-200'
                      : 'bg-white border-gray-400 text-gray-900 placeholder-gray-600'
                      }`}
                  />
                </div>

                <input
                  type="email"
                  placeholder="Email Address"
                  className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${isDark
                    ? 'bg-dark-600 border-white/30 text-white placeholder-gray-200'
                    : 'bg-white border-gray-400 text-gray-900 placeholder-gray-600'
                    }`}
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${isDark
                    ? 'bg-dark-600 border-white/30 text-white placeholder-gray-200'
                    : 'bg-white border-gray-400 text-gray-900 placeholder-gray-600'
                    }`}
                />

                <select
                  className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${isDark
                    ? 'bg-dark-600 border-white/30 text-white'
                    : 'bg-white border-gray-400 text-gray-900'
                    }`}
                >
                  <option value="">Select Service</option>
                  <option value="web">Web Development</option>
                  <option value="mobile">Mobile Development</option>
                  <option value="design">UI/UX Design</option>
                  <option value="marketing">Digital Marketing</option>
                  <option value="other">Other</option>
                </select>

                <textarea
                  rows="4"
                  placeholder="Tell us about your project..."
                  className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none ${isDark
                    ? 'bg-dark-600 border-white/30 text-white placeholder-gray-200'
                    : 'bg-white border-gray-400 text-gray-900 placeholder-gray-600'
                    }`}
                ></textarea>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 shadow-lg text-white"
                  style={{
                    background: 'linear-gradient(to right, #0284c7, #c026d3)',
                    color: '#ffffff',
                    fontWeight: '600',
                    fontSize: '16px',
                    textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                  }}
                >
                  Send Message
                </motion.button>
              </form>

              {/* Trust Indicators */}
              <div className={`flex items-center justify-center space-x-6 mt-6 pt-6 border-t ${isDark ? 'border-white/30' : 'border-gray-200'
                }`}>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
                    Free consultation
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className={`text-sm font-medium ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
                    No commitment required
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CallToAction