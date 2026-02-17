'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDownUp, ChevronDown, Info, ArrowRight, Settings } from 'lucide-react'
import { useBridgeStore } from '@/store/bridgeStore'
import { useWalletStore } from '@/store/walletStore'
import toast from 'react-hot-toast'

type BridgeType = 'plasma' | 'pos'

interface Network {
  id: string
  name: string
  logo: string
  chainId: number
}

interface Token {
  symbol: string
  name: string
  logo: string
  balance: string
}

const BridgeInterface = () => {
  const [bridgeType, setBridgeType] = useState<BridgeType>('pos')
  const [amount, setAmount] = useState('')
  const [selectedToken, setSelectedToken] = useState<Token>({
    symbol: 'RAMA',
    name: 'Ramestta',
    logo: '🔷',
    balance: '0.00',
  })
  const [showTokenList, setShowTokenList] = useState(false)
  const [fromNetwork, setFromNetwork] = useState<Network>({
    id: 'ethereum',
    name: 'Ethereum',
    logo: '⟠',
    chainId: 1,
  })
  const [toNetwork, setToNetwork] = useState<Network>({
    id: 'ramestta',
    name: 'Ramestta',
    logo: '🔷',
    chainId: 1370,
  })

  const { isConnected } = useWalletStore()
  const { initiateBridge, isProcessing } = useBridgeStore()

  const tokens: Token[] = [
    { symbol: 'RAMA', name: 'Ramestta', logo: '🔷', balance: '0.00' },
    { symbol: 'ETH', name: 'Ethereum', logo: '⟠', balance: '0.00' },
    { symbol: 'USDT', name: 'Tether USD', logo: '💵', balance: '0.00' },
    { symbol: 'USDC', name: 'USD Coin', logo: '💰', balance: '0.00' },
  ]

  const handleSwapNetworks = () => {
    const temp = fromNetwork
    setFromNetwork(toNetwork)
    setToNetwork(temp)
  }

  const handleBridge = async () => {
    if (!isConnected) {
      toast.error('Please connect your wallet first')
      return
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount')
      return
    }

    try {
      await initiateBridge({
        type: bridgeType,
        token: selectedToken.symbol,
        amount,
        fromNetwork: fromNetwork.id,
        toNetwork: toNetwork.id,
      })
      toast.success('Bridge transaction initiated!')
      setAmount('')
    } catch (error) {
      toast.error('Bridge transaction failed')
    }
  }

  const estimatedTime = bridgeType === 'plasma' ? '~3 hours' : '~30 minutes'
  const estimatedFee = bridgeType === 'plasma' ? '0.001 ETH' : '0.003 ETH'

  return (
    <div className="max-w-2xl mx-auto">
      {/* Bridge Type Selector */}
      <div className="card mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Bridge Assets</h2>
          <button className="p-2 glass rounded-lg hover:glass-strong transition-all">
            <Settings className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setBridgeType('pos')}
            className={`p-4 rounded-xl transition-all border-2 ${
              bridgeType === 'pos'
                ? 'bg-gradient-to-r from-rama-purple/20 to-rama-blue/20 border-rama-purple'
                : 'glass border-white/10'
            }`}
          >
            <div className="text-sm text-gray-400 mb-1">Proof of Stake</div>
            <div className="text-xl font-bold">PoS Bridge</div>
            <div className="text-xs text-gray-500 mt-2">Faster • Higher Fee</div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setBridgeType('plasma')}
            className={`p-4 rounded-xl transition-all border-2 ${
              bridgeType === 'plasma'
                ? 'bg-gradient-to-r from-rama-purple/20 to-rama-blue/20 border-rama-purple'
                : 'glass border-white/10'
            }`}
          >
            <div className="text-sm text-gray-400 mb-1">Plasma</div>
            <div className="text-xl font-bold">Plasma Bridge</div>
            <div className="text-xs text-gray-500 mt-2">Slower • Lower Fee</div>
          </motion.button>
        </div>

        {/* From Network */}
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-2 block">From</label>
            <div className="glass-strong rounded-xl p-4">
              <div className="flex items-center justify-between mb-4">
                <button className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                  <span className="text-2xl">{fromNetwork.logo}</span>
                  <span className="font-semibold">{fromNetwork.name}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button
                  onClick={handleSwapNetworks}
                  className="p-2 glass rounded-lg hover:glass-strong transition-all hover:rotate-180 duration-500"
                >
                  <ArrowDownUp className="w-5 h-5" />
                </button>
              </div>

              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.0"
                  className="w-full bg-transparent text-3xl font-bold outline-none"
                />
                <button
                  onClick={() => setShowTokenList(!showTokenList)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center space-x-2 glass px-4 py-2 rounded-lg hover:glass-strong transition-all"
                >
                  <span className="text-xl">{selectedToken.logo}</span>
                  <span>{selectedToken.symbol}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              <div className="flex justify-between items-center mt-2 text-sm text-gray-400">
                <span>Balance: {selectedToken.balance} {selectedToken.symbol}</span>
                <button className="text-rama-purple hover:text-rama-blue transition-colors">
                  MAX
                </button>
              </div>
            </div>
          </div>

          {/* To Network */}
          <div>
            <label className="text-sm text-gray-400 mb-2 block">To</label>
            <div className="glass-strong rounded-xl p-4">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{toNetwork.logo}</span>
                <span className="font-semibold">{toNetwork.name}</span>
              </div>
              <div className="text-3xl font-bold mt-4 text-gray-400">
                {amount || '0.0'}
              </div>
              <div className="text-sm text-gray-500 mt-2">
                ≈ {amount || '0.0'} {selectedToken.symbol}
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Info */}
        {amount && parseFloat(amount) > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6 glass rounded-xl p-4 space-y-3"
          >
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Estimated Time</span>
              <span className="font-semibold">{estimatedTime}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Estimated Fee</span>
              <span className="font-semibold">{estimatedFee}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">You will receive</span>
              <span className="font-semibold text-rama-purple">
                ≈ {(parseFloat(amount) * 0.997).toFixed(4)} {selectedToken.symbol}
              </span>
            </div>
            <div className="flex items-start space-x-2 text-xs text-gray-400 pt-2 border-t border-white/10">
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>
                {bridgeType === 'plasma'
                  ? 'Plasma bridge requires a 7-day challenge period for withdrawals to ensure security.'
                  : 'PoS bridge provides faster transfers with checkpoint-based security.'}
              </span>
            </div>
          </motion.div>
        )}

        {/* Bridge Button */}
        <motion.button
          whileHover={{ scale: isConnected ? 1.02 : 1 }}
          whileTap={{ scale: isConnected ? 0.98 : 1 }}
          onClick={handleBridge}
          disabled={!isConnected || isProcessing}
          className={`w-full mt-6 py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center space-x-2 ${
            isConnected
              ? 'btn-primary'
              : 'bg-gray-600 cursor-not-allowed opacity-50'
          }`}
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Processing...</span>
            </>
          ) : isConnected ? (
            <>
              <span>Transfer</span>
              <ArrowRight className="w-5 h-5" />
            </>
          ) : (
            <span>Connect Wallet to Continue</span>
          )}
        </motion.button>
      </div>

      {/* Token Selection Modal */}
      <AnimatePresence>
        {showTokenList && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowTokenList(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="card max-w-md w-full"
            >
              <h3 className="text-xl font-bold mb-4">Select Token</h3>
              <div className="space-y-2">
                {tokens.map((token) => (
                  <button
                    key={token.symbol}
                    onClick={() => {
                      setSelectedToken(token)
                      setShowTokenList(false)
                    }}
                    className="w-full flex items-center justify-between p-4 glass rounded-lg hover:glass-strong transition-all"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{token.logo}</span>
                      <div className="text-left">
                        <div className="font-semibold">{token.symbol}</div>
                        <div className="text-sm text-gray-400">{token.name}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div>{token.balance}</div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default BridgeInterface
