import { motion } from 'framer-motion'
import { Star, Quote, ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'

const Testimonials = () => {
  const { isDark } = useTheme()
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO',
      company: 'TechStart Inc.',
      image: 'SJ',
      rating: 5,
      text: 'Working with this team was an absolute game-changer for our business. They delivered a stunning website that not only looks amazing but also converts visitors into customers. The attention to detail and professional approach exceeded all our expectations.',
      project: 'E-commerce Platform',
      result: '300% increase in online sales'
    },
    {
      name: 'Michael Chen',
      role: 'Founder',
      company: 'GrowthCo',
      image: 'MC',
      rating: 5,
      text: 'The mobile app they developed for us has been a tremendous success. The user experience is intuitive, the design is beautiful, and the performance is flawless. Our customers love it, and it has significantly improved our customer engagement.',
      project: 'Mobile App Development',
      result: '4.8★ App Store rating'
    },
    {
      name: 'Lisa Rodriguez',
      role: 'Marketing Director',
      company: 'InnovateLab',
      image: 'LR',
      rating: 5,
      text: 'Their digital marketing expertise helped us reach new heights. The SEO strategy they implemented doubled our organic traffic, and their social media campaigns generated incredible engagement. Truly professional and results-driven.',
      project: 'Digital Marketing Campaign',
      result: '200% increase in organic traffic'
    },
    {
      name: 'David Thompson',
      role: 'CTO',
      company: 'DataFlow Systems',
      image: 'DT',
      rating: 5,
      text: 'The automation solutions they built for us have streamlined our entire workflow. What used to take hours now happens automatically. The ROI has been incredible, and the system is robust and reliable.',
      project: 'Workflow Automation',
      result: '75% reduction in manual tasks'
    },
    {
      name: 'Emily Watson',
      role: 'Product Manager',
      company: 'DesignHub',
      image: 'EW',
      rating: 5,
      text: 'The UI/UX design work was exceptional. They completely transformed our user interface, making it more intuitive and visually appealing. User satisfaction scores increased dramatically after the redesign.',
      project: 'UI/UX Redesign',
      result: '90% user satisfaction score'
    }
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className={`py-20 ${isDark ? 'bg-dark-800/50' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className={`text-4xl md:text-5xl font-display font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'
            }`}>
            What Our <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent font-bold">Clients Say</span>
          </h2>
          <p className={`text-xl max-w-3xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
            Don't just take our word for it. Here's what our satisfied clients have to say about working with us.
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          key={currentTestimonial}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className={`relative rounded-3xl p-12 mb-12 ${isDark
            ? 'bg-dark-700/50 border border-white/10'
            : 'bg-white border border-gray-200 shadow-xl'
            }`}
        >
          {/* Quote Icon */}
          <div className="absolute top-8 left-8">
            <Quote className="w-12 h-12 text-primary-400/30" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Testimonial Content */}
            <div className="lg:col-span-2">
              {/* Rating */}
              <div className="flex space-x-1 mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className={`text-xl md:text-2xl leading-relaxed mb-8 ${isDark ? 'text-gray-200' : 'text-gray-700'
                }`}>
                "{testimonials[currentTestimonial].text}"
              </blockquote>

              {/* Project Info */}
              <div className={`flex flex-wrap gap-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                <div className={`px-3 py-1 rounded-full ${isDark ? 'bg-primary-500/20 text-primary-300' : 'bg-primary-100 text-primary-600'
                  }`}>
                  {testimonials[currentTestimonial].project}
                </div>
                <div className={`px-3 py-1 rounded-full ${isDark ? 'bg-secondary-500/20 text-secondary-300' : 'bg-secondary-100 text-secondary-600'
                  }`}>
                  {testimonials[currentTestimonial].result}
                </div>
              </div>
            </div>

            {/* Client Info */}
            <div className="text-center lg:text-right">
              {/* Avatar */}
              <div className="w-24 h-24 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto lg:ml-auto lg:mr-0 mb-4">
                {testimonials[currentTestimonial].image}
              </div>

              {/* Client Details */}
              <h4 className={`text-xl font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'
                }`}>
                {testimonials[currentTestimonial].name}
              </h4>
              <p className="text-primary-400 font-medium mb-1">
                {testimonials[currentTestimonial].role}
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                {testimonials[currentTestimonial].company}
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -left-6 transform -translate-y-1/2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${isDark
                ? 'bg-dark-600 hover:bg-dark-500 border border-white/10'
                : 'bg-white hover:bg-gray-50 border border-gray-200 shadow-lg'
                }`}
            >
              <ArrowLeft className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-600'}`} />
            </motion.button>
          </div>

          <div className="absolute top-1/2 -right-6 transform -translate-y-1/2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${isDark
                ? 'bg-dark-600 hover:bg-dark-500 border border-white/10'
                : 'bg-white hover:bg-gray-50 border border-gray-200 shadow-lg'
                }`}
            >
              <ArrowRight className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-600'}`} />
            </motion.button>
          </div>
        </motion.div>

        {/* Testimonial Indicators */}
        <div className="flex justify-center space-x-2 mb-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentTestimonial
                ? 'bg-gradient-to-r from-primary-500 to-secondary-500'
                : isDark
                  ? 'bg-gray-600 hover:bg-gray-500'
                  : 'bg-gray-300 hover:bg-gray-400'
                }`}
            />
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: '500+', label: 'Happy Clients' },
            { number: '4.9/5', label: 'Average Rating' },
            { number: '98%', label: 'Client Retention' },
            { number: '24/7', label: 'Support Available' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={`text-3xl md:text-4xl font-bold mb-2 ${isDark
                ? 'text-primary-400'
                : 'text-primary-600'
                }`}>
                {stat.number}
              </div>
              <div className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials