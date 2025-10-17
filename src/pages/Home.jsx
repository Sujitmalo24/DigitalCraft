import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import ServiceHighlights from '../components/ServiceHighlights'
import ProcessSteps from '../components/ProcessSteps'
import Testimonials from '../components/Testimonials'
import CallToAction from '../components/CallToAction'

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <ServiceHighlights />
      <ProcessSteps />
      <Testimonials />
      <CallToAction />
    </motion.div>
  )
}

export default Home