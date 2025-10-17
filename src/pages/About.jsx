import { motion } from 'framer-motion'
import { Target, Eye, Heart, Award, TrendingUp, CheckCircle, Star, Users, Zap, Shield, Globe, ArrowRight, Sparkles, Rocket, Brain } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Mission-Driven Excellence',
      description: 'We exist to help businesses thrive in the digital age through innovative solutions and exceptional service that delivers measurable results.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Eye,
      title: 'Visionary Innovation',
      description: 'We envision a future where technology seamlessly enhances human experiences and drives meaningful progress for businesses worldwide.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Heart,
      title: 'People-First Philosophy',
      description: 'We believe in putting people at the center of everything we do, creating solutions that truly serve human needs and exceed expectations.',
      color: 'from-rose-500 to-orange-500'
    }
  ]

  const stats = [
    {
      number: '500+',
      label: 'Projects Completed',
      icon: Rocket,
      description: 'Successfully delivered projects across various industries'
    },
    {
      number: '98%',
      label: 'Client Satisfaction',
      icon: Star,
      description: 'Consistently exceeding client expectations'
    },
    {
      number: '50+',
      label: 'Team Members',
      icon: Users,
      description: 'Talented professionals from around the globe'
    },
    {
      number: '5+',
      label: 'Years Experience',
      icon: Award,
      description: 'Years of proven excellence in digital solutions'
    }
  ]

  const expertise = [
    {
      icon: Brain,
      title: 'Strategic Thinking',
      description: 'Data-driven strategies that align with your business goals'
    },
    {
      icon: Zap,
      title: 'Rapid Execution',
      description: 'Fast-paced development without compromising quality'
    },
    {
      icon: Shield,
      title: 'Reliable Solutions',
      description: 'Robust, scalable solutions built to last'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Serving clients worldwide with 24/7 support'
    }
  ]

  const team = [
    {
      name: 'Alex Johnson',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=400&q=80',
      bio: 'Visionary leader with 15+ years in digital innovation and business strategy.',
      expertise: ['Digital Strategy', 'Business Development', 'Team Leadership']
    },
    {
      name: 'Sarah Chen',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=400&q=80',
      bio: 'Award-winning designer passionate about creating beautiful, functional experiences.',
      expertise: ['UI/UX Design', 'Brand Identity', 'Creative Strategy']
    },
    {
      name: 'Michael Rodriguez',
      role: 'Chief Technology Officer',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=400&q=80',
      bio: 'Technical architect specializing in scalable solutions and emerging technologies.',
      expertise: ['Full-Stack Development', 'Cloud Architecture', 'AI/ML']
    },
    {
      name: 'Emily Park',
      role: 'Head of Strategy',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=400&q=80',
      bio: 'Strategic thinker focused on driving growth through data-driven insights.',
      expertise: ['Market Analysis', 'Growth Strategy', 'Data Analytics']
    }
  ]

  return (
    <div className="pt-16 bg-white dark:bg-gray-900 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-100/30 to-secondary-100/30"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center px-6 py-3 bg-white/80 border border-primary-200 rounded-full text-primary-700 text-sm font-semibold mb-8 shadow-sm"
            >
              <Sparkles className="w-4 h-4 mr-2 text-primary-500" />
              Trusted by 500+ businesses worldwide
              <Star className="w-4 h-4 ml-2 text-yellow-500" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-8 leading-tight"
            >
              About{' '}
              <span className="font-bold text-primary-600">
                DigitalCraft
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12"
            >
              We're a team of passionate creators, strategists, and technologists dedicated to
              crafting digital experiences that make a lasting impact on businesses and their customers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12"
            >
              {[
                { icon: CheckCircle, text: 'Award-winning team', color: 'text-green-600' },
                { icon: CheckCircle, text: '5+ years of excellence', color: 'text-blue-600' },
                { icon: CheckCircle, text: '98% client satisfaction', color: 'text-purple-600' }
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center text-gray-800 font-medium bg-white/70 px-6 py-3 rounded-full border border-gray-200 shadow-sm"
                >
                  <item.icon className={`w-5 h-5 ${item.color} mr-3`} />
                  <span>{item.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl">
                Discover Our Story
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button className="inline-flex items-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-full hover:bg-gray-50 transition-all duration-300 border border-gray-300 shadow-sm">
                Meet Our Team
                <Users className="w-5 h-5 ml-2" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-flex items-center px-4 py-2 bg-primary-100 border border-primary-200 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <Target className="w-4 h-4 mr-2" />
              Our Foundation
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Our <span className="text-primary-600">Core Values</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              The principles that guide everything we do and shape how we serve our clients with excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group bg-white border-2 border-gray-100 rounded-3xl p-8 hover:border-primary-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative mb-8">
                  <div className={`w-20 h-20 bg-gradient-to-br ${value.color} rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <value.icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary-200 rounded-full"></div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-6 group-hover:text-primary-600 transition-colors duration-300">
                  {value.title}
                </h3>

                <p className="text-gray-600 leading-relaxed text-base">
                  {value.description}
                </p>

                <div className={`mt-6 h-1 w-16 bg-gradient-to-r ${value.color} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-flex items-center px-4 py-2 bg-secondary-100 border border-secondary-200 rounded-full text-secondary-700 text-sm font-semibold mb-6">
              <TrendingUp className="w-4 h-4 mr-2" />
              Our Achievements
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Our <span className="text-primary-600">Impact</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Numbers that reflect our commitment to excellence and client success across every project we deliver.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center bg-white border-2 border-gray-100 rounded-3xl p-8 hover:border-primary-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>

                <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-600 mb-3">
                  {stat.number}
                </div>

                <div className="text-gray-800 font-semibold text-sm md:text-base mb-3">{stat.label}</div>
                <p className="text-gray-500 text-xs leading-relaxed">{stat.description}</p>

                <div className="mt-6 h-1 w-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-flex items-center px-4 py-2 bg-primary-100 border border-primary-200 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <Zap className="w-4 h-4 mr-2" />
              What Sets Us Apart
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Our <span className="text-primary-600 dark:text-primary-400">Expertise</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              The unique combination of skills and approaches that make us the ideal partner for your digital transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {expertise.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white border-2 border-gray-100 rounded-3xl p-6 hover:border-primary-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-8">
                <span className="inline-flex items-center px-4 py-2 bg-primary-100 border border-primary-200 rounded-full text-primary-700 text-sm font-semibold mb-6">
                  <Users className="w-4 h-4 mr-2" />
                  Leadership
                </span>
                <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                  Meet Our <span className="text-primary-600 dark:text-primary-400">Founder</span>
                </h2>
              </div>

              <blockquote className="text-xl text-gray-700 leading-relaxed mb-8 italic border-l-4 border-primary-500 pl-6 bg-white/70 p-6 rounded-r-2xl shadow-sm">
                "I founded DigitalCraft with a simple belief: that great design and technology
                should be accessible to businesses of all sizes. Our mission is to democratize
                digital excellence and help every client achieve their full potential."
              </blockquote>

              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                With over 15 years of experience in digital innovation, Alex has led teams
                at Fortune 500 companies and successful startups, bringing a unique perspective
                to every project and ensuring exceptional results for our clients.
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-4 bg-white/70 p-4 rounded-2xl border border-gray-200">
                  <Award className="w-6 h-6 text-primary-600 flex-shrink-0" />
                  <span className="text-gray-700">Forbes 30 Under 30 • Tech Innovator Award</span>
                </div>
                <div className="flex items-center space-x-4 bg-white/70 p-4 rounded-2xl border border-gray-200">
                  <TrendingUp className="w-6 h-6 text-secondary-600 flex-shrink-0" />
                  <span className="text-gray-700">Led 50+ successful digital transformations</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl p-4 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=700&fit=crop&crop=face"
                  alt="Alex Johnson, Founder"
                  className="w-full h-96 object-cover rounded-2xl"
                />
                <div className="absolute inset-4 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent rounded-2xl"></div>
                <div className="absolute bottom-8 left-8 text-white">
                  <h3 className="text-2xl font-bold mb-1">Alex Johnson</h3>
                  <p className="text-primary-200 font-medium">Founder & CEO</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-flex items-center px-4 py-2 bg-secondary-100 border border-secondary-200 rounded-full text-secondary-700 text-sm font-semibold mb-6">
              <Users className="w-4 h-4 mr-2" />
              Our People
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Meet Our <span className="text-primary-600 dark:text-primary-400">Expert Team</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Meet the talented individuals who bring creativity, expertise, and passion to every project we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white border-2 border-gray-100 rounded-3xl p-6 hover:border-primary-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 via-transparent to-transparent"></div>
                </div>

                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-primary-600 font-semibold mb-4 text-sm uppercase tracking-wide">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>

                  {/* Expertise Tags */}
                  <div className="flex flex-wrap gap-2 justify-center mb-4">
                    {member.expertise.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-primary-100 text-primary-700 text-xs rounded-full border border-primary-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="h-1 w-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mt-20"
          >
            <div className="bg-gradient-to-br from-primary-50 to-secondary-50 border-2 border-primary-200 rounded-3xl p-12 max-w-3xl mx-auto shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Rocket className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Ready to Work With Us?
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                Let's discuss how our experienced team can help bring your vision to life with innovative digital solutions that drive real results.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl">
                  Start Your Project
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
                <button className="inline-flex items-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-full hover:bg-gray-50 transition-all duration-300 border-2 border-gray-300 shadow-sm">
                  Schedule a Call
                  <Globe className="w-5 h-5 ml-2" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About