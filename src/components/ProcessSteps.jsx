import { motion } from 'framer-motion'
import { MessageSquare, Lightbulb, Code2, Rocket, ArrowRight, Clock } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const ProcessSteps = () => {
  const { isDark } = useTheme()

  const steps = [
    {
      icon: MessageSquare,
      title: 'Discovery & Planning',
      description: 'We start by understanding your business goals, target audience, and project requirements through detailed consultation.',
      features: ['Requirements Analysis', 'Market Research', 'Project Roadmap'],
      duration: '1-2 weeks',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Lightbulb,
      title: 'Design & Strategy',
      description: 'Our team creates wireframes, prototypes, and design systems that align with your brand and user experience goals.',
      features: ['UI/UX Design', 'Prototyping', 'Brand Integration'],
      duration: '2-3 weeks',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Code2,
      title: 'Development',
      description: 'We build your solution using cutting-edge technologies, following best practices for performance and scalability.',
      features: ['Frontend Development', 'Backend Integration', 'Quality Assurance'],
      duration: '4-8 weeks',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Rocket,
      title: 'Launch & Support',
      description: 'We deploy your project and provide ongoing support, maintenance, and optimization to ensure continued success.',
      features: ['Deployment', 'Performance Monitoring', '24/7 Support'],
      duration: 'Ongoing',
      color: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <section className={`py-24 ${isDark ? 'bg-gradient-to-b from-dark-900 to-dark-800' : 'bg-gradient-to-b from-gray-50 to-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-6 ${isDark ? 'bg-primary-500/10 text-primary-300 border border-primary-400/20' : 'bg-primary-50 text-primary-600 border border-primary-200'
            }`}>
            <Clock className="w-4 h-4 mr-2" />
            Our Development Process
          </div>
          <h2 className={`text-4xl md:text-6xl font-display font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            From Idea to{' '}
            <span className={`${isDark ? 'text-primary-400' : 'text-primary-600'} font-bold`}>
              Reality
            </span>
          </h2>
          <p className={`text-xl max-w-3xl mx-auto leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            A streamlined, transparent process designed to deliver exceptional results while keeping you informed every step of the way.
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Vertical Timeline Line (Mobile) */}
          <div className={`absolute left-8 top-0 bottom-0 w-0.5 lg:hidden ${isDark ? 'bg-gradient-to-b from-primary-500/30 to-secondary-500/30' : 'bg-gradient-to-b from-primary-300 to-secondary-300'
            }`}></div>

          {/* Horizontal Timeline Line (Desktop) */}
          <div className={`absolute top-20 left-0 right-0 h-0.5 hidden lg:block ${isDark ? 'bg-gradient-to-r from-transparent via-primary-500/30 to-transparent' : 'bg-gradient-to-r from-transparent via-primary-300 to-transparent'
            }`}></div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 lg:left-1/2 lg:transform lg:-translate-x-1/2 lg:top-16 -top-2 z-20">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${step.color} shadow-lg`}>
                    <div className="w-full h-full rounded-full bg-white/20 animate-pulse"></div>
                  </div>
                </div>

                {/* Step Card */}
                <div className={`relative ml-16 lg:ml-0 lg:mt-24 rounded-3xl p-8 transition-all duration-500 group-hover:scale-105 ${isDark
                  ? 'bg-dark-800/60 backdrop-blur-sm border border-white/10 hover:border-white/20 shadow-xl hover:shadow-2xl'
                  : 'bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-gray-300 shadow-lg hover:shadow-xl'
                  }`}>
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 left-6">
                    <div className={`w-10 h-10 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                      {index + 1}
                    </div>
                  </div>

                  {/* Step Icon */}
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${step.color} bg-opacity-10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className={`w-10 h-10 text-transparent bg-gradient-to-r ${step.color} bg-clip-text`} style={{
                      filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.3))'
                    }} />
                  </div>

                  {/* Step Content */}
                  <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {step.title}
                  </h3>

                  <p className={`text-base leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    {step.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3 mb-6">
                    {step.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: (index * 0.15) + (featureIndex * 0.1) }}
                        className={`flex items-center space-x-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
                      >
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${step.color} flex-shrink-0`}></div>
                        <span className="font-medium">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Duration Badge */}
                  <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-semibold ${isDark
                    ? 'bg-gradient-to-r from-primary-500/20 to-secondary-500/20 text-primary-300 border border-primary-400/30'
                    : 'bg-gradient-to-r from-primary-50 to-secondary-50 text-primary-700 border border-primary-200'
                    }`}>
                    <Clock className="w-4 h-4" />
                    <span>{step.duration}</span>
                  </div>
                </div>

                {/* Connection Arrow (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 -right-3 z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
                      className={`w-6 h-6 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center shadow-lg`}
                    >
                      <ArrowRight className="w-3 h-3 text-white" />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-20"
        >
          <div className={`inline-flex items-center justify-center space-x-8 px-8 py-6 rounded-2xl ${isDark
            ? 'bg-gradient-to-r from-primary-500/10 to-secondary-500/10 border border-primary-400/20'
            : 'bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-200'
            }`}>
            <div className="text-center">
              <div className={`text-3xl font-bold ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>98%</div>
              <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Client Satisfaction</div>
            </div>
            <div className={`w-px h-12 ${isDark ? 'bg-white/10' : 'bg-gray-300'}`}></div>
            <div className="text-center">
              <div className={`text-3xl font-bold ${isDark ? 'text-secondary-400' : 'text-secondary-600'}`}>150+</div>
              <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Projects Delivered</div>
            </div>
            <div className={`w-px h-12 ${isDark ? 'bg-white/10' : 'bg-gray-300'}`}></div>
            <div className="text-center">
              <div className={`text-3xl font-bold ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>24/7</div>
              <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Support Available</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProcessSteps