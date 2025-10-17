import { Link } from 'react-router-dom'
import { Zap, Mail, Phone, MapPin, Twitter, Linkedin, Github, Instagram } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const Footer = () => {
  const { isDark } = useTheme()
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
  ]

  const services = [
    'Web Development',
    'Mobile Apps',
    'UI/UX Design',
    'Digital Marketing',
    'Brand Strategy',
    'Consulting'
  ]

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ]

  return (
    <footer className={`${isDark
        ? 'bg-gray-900 border-t border-gray-700'
        : 'bg-gray-50 border-t border-gray-200'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'
                }`}>
                DigitalCraft
              </span>
            </Link>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
              Crafting digital experiences that drive growth and innovation.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${isDark
                      ? 'bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white'
                      : 'bg-white hover:bg-gray-100 text-gray-500 hover:text-gray-900 border border-gray-200'
                    }`}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'
              }`}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className={`text-sm hover:text-blue-600 transition-colors ${isDark ? 'text-gray-300 hover:text-blue-400' : 'text-gray-600'
                      }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'
              }`}>
              Services
            </h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className={`text-sm cursor-pointer hover:text-blue-600 transition-colors ${isDark ? 'text-gray-300 hover:text-blue-400' : 'text-gray-600'
                    }`}>
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-6">
            <div>
              <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'
                }`}>
                Contact
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-blue-500" />
                  <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                    hello@digitalcraft.com
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-blue-500" />
                  <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                    +1 (555) 123-4567
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                    San Francisco, CA
                  </span>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className={`font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'
                }`}>
                Newsletter
              </h4>
              <div className="space-y-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark
                      ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                />
                <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center ${isDark ? 'border-white/10' : 'border-gray-200'
          }`}>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
            © 2024 DigitalCraft. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="#" className={`hover:text-primary-400 text-sm transition-colors ${isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
              Privacy Policy
            </Link>
            <Link to="#" className={`hover:text-primary-400 text-sm transition-colors ${isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
              Terms of Service
            </Link>
            <Link to="#" className={`hover:text-primary-400 text-sm transition-colors ${isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer