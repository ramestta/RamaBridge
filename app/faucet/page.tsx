'use client'

import { motion } from 'framer-motion'
import { Droplet, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { useWalletStore } from '@/store/walletStore'
import toast from 'react-hot-toast'

const Faucet = () => {
  const { isConnected, address } = useWalletStore()
  const [isRequesting, setIsRequesting] = useState(false)
  const [lastRequest, setLastRequest] = useState<number | null>(null)

  const faucetTokens = [
    { symbol: 'RAMA', amount: '10', logo: '🔷', available: true },
    { symbol: 'ETH', amount: '0.1', logo: '⟠', available: true },
    { symbol: 'USDT', amount: '100', logo: '💵', available: false },
  ]

  const recentClaims = [
    { address: '0x1234...5678', token: 'RAMA', amount: '10', time: '2 min ago' },
    { address: '0x8765...4321', token: 'ETH', amount: '0.1', time: '5 min ago' },
    { address: '0xabcd...efgh', token: 'RAMA', amount: '10', time: '12 min ago' },
    { address: '0xfedc...ba98', token: 'ETH', amount: '0.1', time: '18 min ago' },
  ]

  const canRequest = () => {
    if (!lastRequest) return true
    const timeSinceLastRequest = Date.now() - lastRequest
    const cooldownPeriod = 24 * 60 * 60 * 1000 // 24 hours
    return timeSinceLastRequest >= cooldownPeriod
  }

  const getTimeUntilNextRequest = () => {
    if (!lastRequest) return null
    const timeSinceLastRequest = Date.now() - lastRequest
    const cooldownPeriod = 24 * 60 * 60 * 1000
    const timeRemaining = cooldownPeriod - timeSinceLastRequest
    const hoursRemaining = Math.floor(timeRemaining / (60 * 60 * 1000))
    const minutesRemaining = Math.floor((timeRemaining % (60 * 60 * 1000)) / (60 * 1000))
    return `${hoursRemaining}h ${minutesRemaining}m`
  }

  const handleRequest = async (token: string) => {
    if (!isConnected) {
      toast.error('Please connect your wallet first')
      return
    }

    if (!canRequest()) {
      toast.error(`Please wait ${getTimeUntilNextRequest()} before requesting again`)
      return
    }

    setIsRequesting(true)
    try {
      // Simulate faucet request
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success(`${token} tokens sent to your wallet!`)
      setLastRequest(Date.now())
    } catch (error) {
      toast.error('Faucet request failed')
    } finally {
      setIsRequesting(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-rama-purple to-rama-blue mb-6">
          <Droplet className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-4xl font-bold mb-2">Testnet Faucet</h1>
        <p className="text-gray-400 text-lg">Get free testnet tokens for development</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Faucet Tokens */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold mb-6">Available Tokens</h2>
            <div className="space-y-4">
              {faucetTokens.map((token, index) => (
                <motion.div
                  key={token.symbol}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className={`card ${token.available ? 'hover:glow-box' : 'opacity-60'}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-5xl">{token.logo}</div>
                      <div>
                        <div className="font-bold text-2xl">{token.symbol}</div>
                        <div className="text-gray-400">
                          Get {token.amount} {token.symbol} per request
                        </div>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: token.available ? 1.05 : 1 }}
                      whileTap={{ scale: token.available ? 0.95 : 1 }}
                      onClick={() => handleRequest(token.symbol)}
                      disabled={!token.available || !isConnected || isRequesting || !canRequest()}
                      className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                        token.available && isConnected && canRequest()
                          ? 'btn-primary'
                          : 'bg-gray-600 cursor-not-allowed opacity-50'
                      }`}
                    >
                      {isRequesting ? 'Requesting...' : token.available ? 'Request' : 'Coming Soon'}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Wallet Info */}
            {isConnected && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="card mt-6 bg-gradient-to-r from-rama-purple/10 to-rama-blue/10"
              >
                <div className="flex items-center space-x-3 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="font-semibold">Wallet Connected</span>
                </div>
                <div className="text-sm text-gray-400 font-mono">{address}</div>
                {!canRequest() && (
                  <div className="mt-4 flex items-center space-x-2 text-yellow-400">
                    <Clock className="w-5 h-5" />
                    <span>Next request available in {getTimeUntilNextRequest()}</span>
                  </div>
                )}
              </motion.div>
            )}

            {!isConnected && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="card mt-6 bg-yellow-500/10 border-yellow-500/30"
              >
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-yellow-400 mb-1">Wallet Not Connected</div>
                    <div className="text-sm text-gray-400">
                      Please connect your wallet to request testnet tokens
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">
          {/* Guidelines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card"
          >
            <h3 className="text-xl font-bold mb-4">Guidelines</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start space-x-2">
                <span className="text-rama-purple">•</span>
                <span>One request per wallet every 24 hours</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-rama-purple">•</span>
                <span>Testnet tokens have no real value</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-rama-purple">•</span>
                <span>Use only for testing and development</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-rama-purple">•</span>
                <span>Tokens delivered within 1 minute</span>
              </li>
            </ul>
          </motion.div>

          {/* Recent Claims */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <h3 className="text-xl font-bold mb-4">Recent Claims</h3>
            <div className="space-y-3">
              {recentClaims.map((claim, index) => (
                <div 
                  key={index}
                  className="text-sm pb-3 border-b border-white/10 last:border-0"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-rama-purple">{claim.address}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-400">
                    <span>{claim.amount} {claim.token}</span>
                    <span>{claim.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card bg-gradient-to-r from-rama-purple/10 to-rama-blue/10"
          >
            <h3 className="text-lg font-bold mb-4">Faucet Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Total Requests</span>
                <span className="font-bold">12,453</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Active Today</span>
                <span className="font-bold">342</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Tokens Distributed</span>
                <span className="font-bold">124.5K</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Faucet
