import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const ThemeToggle = ({ className = '' }) => {
    const { isDark, toggleTheme } = useTheme()

    return (
        <motion.button
            onClick={toggleTheme}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${isDark
                ? 'bg-dark-700/50 hover:bg-dark-600/70 border border-white/10 text-white'
                : 'bg-white/90 hover:bg-white border border-gray-200 text-gray-800 shadow-lg'
                } backdrop-blur-sm ${className}`}
            aria-label="Toggle theme"
        >
            <motion.div
                initial={false}
                animate={{
                    rotate: isDark ? 0 : 180,
                    scale: isDark ? 1 : 0.8
                }}
                transition={{ duration: 0.3 }}
                className="absolute"
            >
                {isDark ? (
                    <Sun className="w-5 h-5" />
                ) : (
                    <Moon className="w-5 h-5" />
                )}
            </motion.div>

            {/* Glow effect */}
            <div className={`absolute inset-0 rounded-full transition-opacity duration-300 ${isDark
                ? 'bg-gradient-to-r from-primary-500/20 to-secondary-500/20 opacity-0 hover:opacity-100'
                : 'bg-gradient-to-r from-yellow-400/20 to-orange-400/20 opacity-0 hover:opacity-100'
                }`} />
        </motion.button>
    )
}

export default ThemeToggle