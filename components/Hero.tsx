'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react'

const Hero = () => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Transfer assets in seconds',
    },
    {
      icon: Shield,
      title: 'Secure & Safe',
      description: 'Military-grade security',
    },
    {
      icon: TrendingUp,
      title: 'Low Fees',
      description: 'Minimal transaction costs',
    },
  ]

  return (
    <div className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rama-purple/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rama-blue/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-rama-purple via-rama-blue to-rama-cyan bg-clip-text text-transparent">
                RamaBridge
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-12"
          >
            Bridge your assets seamlessly across networks with our advanced{' '}
            <span className="text-rama-purple font-semibold">Plasma</span> and{' '}
            <span className="text-rama-blue font-semibold">PoS</span> technology
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
          >
            <button className="btn-primary flex items-center justify-center space-x-2 text-lg">
              <span>Start Bridging</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="btn-secondary flex items-center justify-center space-x-2 text-lg">
              <span>Learn More</span>
            </button>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="card hover:glow-box"
              >
                <feature.icon className="w-12 h-12 text-rama-purple mb-4 mx-auto" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Hero
