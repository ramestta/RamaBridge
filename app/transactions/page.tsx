'use client'

import { motion } from 'framer-motion'
import { Search, Filter, ExternalLink, CheckCircle, Clock, XCircle, Loader } from 'lucide-react'
import { useState } from 'react'
import { useBridgeStore } from '@/store/bridgeStore'

const Transactions = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'processing' | 'completed' | 'failed'>('all')
  const { transactions } = useBridgeStore()

  const mockTransactions = [
    {
      id: 'tx_001',
      type: 'pos',
      token: 'RAMA',
      amount: '500',
      fromNetwork: 'Ethereum',
      toNetwork: 'Ramestta',
      status: 'completed',
      timestamp: Date.now() - 3600000,
      txHash: '0x1234...5678',
    },
    {
      id: 'tx_002',
      type: 'plasma',
      token: 'ETH',
      amount: '0.5',
      fromNetwork: 'Ramestta',
      toNetwork: 'Ethereum',
      status: 'processing',
      timestamp: Date.now() - 7200000,
      txHash: '0x8765...4321',
    },
    {
      id: 'tx_003',
      type: 'pos',
      token: 'USDT',
      amount: '1000',
      fromNetwork: 'Ethereum',
      toNetwork: 'Ramestta',
      status: 'completed',
      timestamp: Date.now() - 86400000,
      txHash: '0xabcd...efgh',
    },
  ]

  const allTransactions = [...transactions, ...mockTransactions]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case 'processing':
        return <Loader className="w-5 h-5 text-blue-400 animate-spin" />
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-400" />
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-400" />
      default:
        return <Clock className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400 bg-green-400/10'
      case 'processing':
        return 'text-blue-400 bg-blue-400/10'
      case 'pending':
        return 'text-yellow-400 bg-yellow-400/10'
      case 'failed':
        return 'text-red-400 bg-red-400/10'
      default:
        return 'text-gray-400 bg-gray-400/10'
    }
  }

  const formatTime = (timestamp: number) => {
    const diff = Date.now() - timestamp
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(hours / 24)
    
    if (days > 0) return `${days}d ago`
    if (hours > 0) return `${hours}h ago`
    return 'Just now'
  }

  const filteredTransactions = allTransactions.filter(tx => {
    const matchesSearch = tx.txHash?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tx.token.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === 'all' || tx.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="container mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">Transactions</h1>
        <p className="text-gray-400">Track your bridge transaction history</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card mb-8"
      >
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by token or tx hash..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="input-field"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="processing">Processing</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Transactions List */}
      <div className="space-y-4">
        {filteredTransactions.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card text-center py-12"
          >
            <p className="text-gray-400 text-lg">No transactions found</p>
          </motion.div>
        ) : (
          filteredTransactions.map((tx, index) => (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              className="card hover:glow-box cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start space-x-4">
                  {getStatusIcon(tx.status)}
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-bold text-lg">{tx.amount} {tx.token}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold uppercase ${getStatusColor(tx.status)}`}>
                        {tx.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-400">
                      {tx.fromNetwork} → {tx.toNetwork}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {tx.type.toUpperCase()} Bridge • {formatTime(tx.timestamp)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  {tx.txHash && (
                    <div className="text-right">
                      <div className="text-xs text-gray-400 mb-1">Transaction Hash</div>
                      <div className="font-mono text-sm text-rama-purple">
                        {tx.txHash}
                      </div>
                    </div>
                  )}
                  <button className="p-2 glass rounded-lg hover:glass-strong transition-all">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}

export default Transactions
