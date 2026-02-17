'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import { useWalletStore } from '@/store/walletStore'

const Portfolio = () => {
  const { isConnected, address } = useWalletStore()

  const assets = [
    { symbol: 'RAMA', name: 'Ramestta', balance: '1,250.00', value: '$2,500.00', change: '+12.5%', positive: true, logo: '🔷' },
    { symbol: 'ETH', name: 'Ethereum', balance: '0.5', value: '$1,250.00', change: '+5.2%', positive: true, logo: '⟠' },
    { symbol: 'USDT', name: 'Tether USD', balance: '5,000.00', value: '$5,000.00', change: '+0.1%', positive: true, logo: '💵' },
    { symbol: 'USDC', name: 'USD Coin', balance: '2,500.00', value: '$2,500.00', change: '-0.2%', positive: false, logo: '💰' },
  ]

  const recentActivity = [
    { type: 'deposit', token: 'RAMA', amount: '500', time: '2 hours ago', network: 'Ethereum' },
    { type: 'withdraw', token: 'ETH', amount: '0.2', time: '5 hours ago', network: 'Ramestta' },
    { type: 'deposit', token: 'USDT', amount: '1,000', time: '1 day ago', network: 'Ethereum' },
  ]

  const totalValue = assets.reduce((sum, asset) => sum + parseFloat(asset.value.replace(/[$,]/g, '')), 0)

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <Wallet className="w-16 h-16 mx-auto mb-4 text-rama-purple" />
            <h2 className="text-2xl font-bold mb-4">Connect Your Wallet</h2>
            <p className="text-gray-400 mb-6">Please connect your wallet to view your portfolio</p>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">Portfolio</h1>
        <p className="text-gray-400">Manage your cross-chain assets</p>
      </motion.div>

      {/* Total Value Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card mb-8 bg-gradient-to-r from-rama-purple/10 to-rama-blue/10"
      >
        <div className="text-sm text-gray-400 mb-2">Total Portfolio Value</div>
        <div className="text-5xl font-bold mb-4 glow-text">
          ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <div className="flex items-center space-x-2 text-green-400">
          <TrendingUp className="w-5 h-5" />
          <span className="text-lg font-semibold">+8.3% (24h)</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Assets */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold mb-6">Your Assets</h2>
            <div className="space-y-4">
              {assets.map((asset, index) => (
                <motion.div
                  key={asset.symbol}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="card hover:glow-box cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-4xl">{asset.logo}</div>
                      <div>
                        <div className="font-bold text-lg">{asset.symbol}</div>
                        <div className="text-sm text-gray-400">{asset.name}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{asset.balance}</div>
                      <div className="text-sm text-gray-400">{asset.value}</div>
                      <div className={`text-sm font-semibold ${asset.positive ? 'text-green-400' : 'text-red-400'}`}>
                        {asset.change}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="card"
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${
                      activity.type === 'deposit' 
                        ? 'bg-green-500/20' 
                        : 'bg-red-500/20'
                    }`}>
                      {activity.type === 'deposit' ? (
                        <ArrowDownLeft className="w-5 h-5 text-green-400" />
                      ) : (
                        <ArrowUpRight className="w-5 h-5 text-red-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold capitalize">{activity.type}</div>
                      <div className="text-sm text-gray-400">
                        {activity.amount} {activity.token}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {activity.network} • {activity.time}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Portfolio
