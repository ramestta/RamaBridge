import { create } from 'zustand'

interface BridgeTransaction {
  id: string
  type: 'plasma' | 'pos'
  token: string
  amount: string
  fromNetwork: string
  toNetwork: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  timestamp: number
  txHash?: string
}

interface BridgeState {
  transactions: BridgeTransaction[]
  isProcessing: boolean
  currentTransaction: BridgeTransaction | null
  initiateBridge: (params: Omit<BridgeTransaction, 'id' | 'status' | 'timestamp'>) => Promise<void>
  updateTransactionStatus: (id: string, status: BridgeTransaction['status']) => void
  getTransactionById: (id: string) => BridgeTransaction | undefined
}

export const useBridgeStore = create<BridgeState>((set, get) => ({
  transactions: [],
  isProcessing: false,
  currentTransaction: null,

  initiateBridge: async (params) => {
    const transaction: BridgeTransaction = {
      ...params,
      id: `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      status: 'pending',
      timestamp: Date.now(),
    }

    set({ 
      isProcessing: true, 
      currentTransaction: transaction,
      transactions: [transaction, ...get().transactions]
    })

    try {
      // Simulate bridge transaction
      // In a real implementation, this would interact with smart contracts
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Update to processing
      get().updateTransactionStatus(transaction.id, 'processing')
      
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Update to completed
      get().updateTransactionStatus(transaction.id, 'completed')
      
      set({ isProcessing: false, currentTransaction: null })
    } catch (error) {
      console.error('Bridge transaction failed:', error)
      get().updateTransactionStatus(transaction.id, 'failed')
      set({ isProcessing: false, currentTransaction: null })
      throw error
    }
  },

  updateTransactionStatus: (id, status) => {
    set(state => ({
      transactions: state.transactions.map(tx =>
        tx.id === id ? { ...tx, status } : tx
      ),
    }))
  },

  getTransactionById: (id) => {
    return get().transactions.find(tx => tx.id === id)
  },
}))
