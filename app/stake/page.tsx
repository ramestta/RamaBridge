'use client'

import { motion } from 'framer-motion'
import { Lock, Unlock, TrendingUp, Calendar, Coins } from 'lucide-react'
import { useState } from 'react'
import { useWalletStore } from '@/store/walletStore'
import toast from 'react-hot-toast'

const Stake = () => {
  const { isConnected } = useWalletStore()
  const [stakeAmount, setStakeAmount] = useState('')
  const [selectedDuration, setSelectedDuration] = useState(30)
  const [isStaking, setIsStaking] = useState(false)

  const stakingPlans = [
    { duration: 30, apy: 8, label: '30 Days' },
    { duration: 90, apy: 12, label: '90 Days' },
    { duration: 180, apy: 18, label: '180 Days' },
    { duration: 365, apy: 25, label: '1 Year' },
  ]

  const userStakes = [
    { amount: '1,000', apy: 18, duration: 180, daysLeft: 45, earned: '24.50' },
    { amount: '2,500', apy: 25, duration: 365, daysLeft: 120, earned: '85.62' },
  ]

  const calculateRewards = () => {
    if (!stakeAmount || parseFloat(stakeAmount) === 0) return '0.00'
    const amount = parseFloat(stakeAmount)
    const plan = stakingPlans.find(p => p.duration === selectedDuration)
    if (!plan) return '0.00'
    return ((amount * plan.apy / 100) * (selectedDuration / 365)).toFixed(2)
  }

  const handleStake = async () => {
    if (!isConnected) {
      toast.error('Please connect your wallet first')
      return
    }

    if (!stakeAmount || parseFloat(stakeAmount) <= 0) {
      toast.error('Please enter a valid amount')
      return
    }

    setIsStaking(true)
    try {
      // Simulate staking transaction
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success(`Successfully staked ${stakeAmount} RAMA!`)
      setStakeAmount('')
    } catch (error) {
      toast.error('Staking failed')
    } finally {
      setIsStaking(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">Stake RAMA</h1>
        <p className="text-gray-400">Earn rewards by staking your tokens</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Staking Interface */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <h2 className="text-2xl font-bold mb-6">Stake Your Tokens</h2>

            {/* Amount Input */}
            <div className="mb-6">
              <label className="text-sm text-gray-400 mb-2 block">Amount to Stake</label>
              <div className="glass-strong rounded-xl p-4">
                <input
                  type="number"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  placeholder="0.0"
                  className="w-full bg-transparent text-3xl font-bold outline-none"
                />
                <div className="flex justify-between items-center mt-2 text-sm text-gray-400">
                  <span>Available: 5,000 RAMA</span>
                  <button className="text-rama-purple hover:text-rama-blue transition-colors">
                    MAX
                  </button>
                </div>
              </div>
            </div>

            {/* Staking Plans */}
            <div className="mb-6">
              <label className="text-sm text-gray-400 mb-3 block">Select Duration</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {stakingPlans.map((plan) => (
                  <motion.button
                    key={plan.duration}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedDuration(plan.duration)}
                    className={`p-4 rounded-xl transition-all border-2 ${
                      selectedDuration === plan.duration
                        ? 'bg-gradient-to-r from-rama-purple/20 to-rama-blue/20 border-rama-purple'
                        : 'glass border-white/10'
                    }`}
                  >
                    <div className="text-2xl font-bold text-rama-purple">{plan.apy}%</div>
                    <div className="text-sm text-gray-400 mt-1">{plan.label}</div>
                    <div className="text-xs text-gray-500 mt-1">APY</div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Rewards Calculation */}
            {stakeAmount && parseFloat(stakeAmount) > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="glass rounded-xl p-4 mb-6 space-y-3"
              >
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Staking Amount</span>
                  <span className="font-semibold">{stakeAmount} RAMA</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Duration</span>
                  <span className="font-semibold">{selectedDuration} Days</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">APY</span>
                  <span className="font-semibold text-rama-purple">
                    {stakingPlans.find(p => p.duration === selectedDuration)?.apy}%
                  </span>
                </div>
                <div className="border-t border-white/10 pt-3 flex justify-between">
                  <span className="text-gray-400">Estimated Rewards</span>
                  <span className="font-bold text-lg text-rama-purple">
                    {calculateRewards()} RAMA
                  </span>
                </div>
              </motion.div>
            )}

            {/* Stake Button */}
            <motion.button
              whileHover={{ scale: isConnected ? 1.02 : 1 }}
              whileTap={{ scale: isConnected ? 0.98 : 1 }}
              onClick={handleStake}
              disabled={!isConnected || isStaking}
              className={`w-full py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center space-x-2 ${
                isConnected
                  ? 'btn-primary'
                  : 'bg-gray-600 cursor-not-allowed opacity-50'
              }`}
            >
              {isStaking ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Staking...</span>
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  <span>{isConnected ? 'Stake Now' : 'Connect Wallet'}</span>
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Active Stakes */}
          {isConnected && userStakes.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <h2 className="text-2xl font-bold mb-6">Your Active Stakes</h2>
              <div className="space-y-4">
                {userStakes.map((stake, index) => (
                  <div key={index} className="card">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Lock className="w-6 h-6 text-rama-purple" />
                        <div>
                          <div className="font-bold text-xl">{stake.amount} RAMA</div>
                          <div className="text-sm text-gray-400">{stake.apy}% APY</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-400">Earned</div>
                        <div className="font-bold text-rama-purple">{stake.earned} RAMA</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2 text-gray-400">
                        <Calendar className="w-4 h-4" />
                        <span>{stake.daysLeft} days remaining</span>
                      </div>
                      <button className="text-rama-purple hover:text-rama-blue transition-colors font-semibold">
                        Unstake
                      </button>
                    </div>
                    <div className="mt-3 w-full bg-white/5 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-rama-purple to-rama-blue h-2 rounded-full"
                        style={{ width: `${((stake.duration - stake.daysLeft) / stake.duration) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Info Sidebar */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card mb-6 bg-gradient-to-r from-rama-purple/10 to-rama-blue/10"
          >
            <Coins className="w-12 h-12 text-rama-purple mb-4" />
            <h3 className="text-xl font-bold mb-2">Total Staked</h3>
            <div className="text-3xl font-bold mb-4 glow-text">
              125.5M RAMA
            </div>
            <div className="flex items-center space-x-2 text-green-400">
              <TrendingUp className="w-5 h-5" />
              <span>+12.3% this month</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card"
          >
            <h3 className="text-lg font-bold mb-4">Staking Benefits</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start space-x-2">
                <span className="text-rama-purple">•</span>
                <span>Earn passive income on your holdings</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-rama-purple">•</span>
                <span>Higher APY for longer lock periods</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-rama-purple">•</span>
                <span>Compound your rewards automatically</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-rama-purple">•</span>
                <span>Secure and transparent smart contracts</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Stake
