'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Users, Zap, DollarSign } from 'lucide-react'
import { useEffect, useState } from 'react'

const Stats = () => {
  const [stats, setStats] = useState({
    totalVolume: 0,
    totalTransactions: 0,
    activeUsers: 0,
    tvl: 0,
  })

  useEffect(() => {
    // Animate numbers on mount
    const timer = setTimeout(() => {
      setStats({
        totalVolume: 1250000000,
        totalTransactions: 2500000,
        activeUsers: 150000,
        tvl: 850000000,
      })
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  const statsData = [
    {
      icon: DollarSign,
      label: 'Total Volume',
      value: `$${(stats.totalVolume / 1000000000).toFixed(2)}B`,
      color: 'from-rama-purple to-rama-blue',
    },
    {
      icon: Zap,
      label: 'Transactions',
      value: `${(stats.totalTransactions / 1000000).toFixed(1)}M+`,
      color: 'from-rama-blue to-rama-cyan',
    },
    {
      icon: Users,
      label: 'Active Users',
      value: `${(stats.activeUsers / 1000).toFixed(0)}K+`,
      color: 'from-rama-cyan to-rama-purple',
    },
    {
      icon: TrendingUp,
      label: 'TVL',
      value: `$${(stats.tvl / 1000000).toFixed(0)}M`,
      color: 'from-rama-pink to-rama-purple',
    },
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold mb-4">
          Trusted by <span className="bg-gradient-to-r from-rama-purple to-rama-blue bg-clip-text text-transparent">Thousands</span>
        </h2>
        <p className="text-gray-400 text-lg">Real-time network statistics</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="card group cursor-pointer"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} p-3 mb-4 group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-full h-full text-white" />
            </div>
            <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {stat.value}
            </div>
            <div className="text-gray-400">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Stats
