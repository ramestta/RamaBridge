import { create } from 'zustand'
import { BrowserProvider } from 'ethers'

interface WalletState {
  address: string
  isConnected: boolean
  provider: BrowserProvider | null
  chainId: number | null
  balance: string
  connectWallet: () => Promise<void>
  disconnectWallet: () => void
  switchNetwork: (chainId: number) => Promise<void>
}

export const useWalletStore = create<WalletState>((set, get) => ({
  address: '',
  isConnected: false,
  provider: null,
  chainId: null,
  balance: '0',

  connectWallet: async () => {
    try {
      if (typeof window === 'undefined' || !window.ethereum) {
        alert('Please install MetaMask or another Web3 wallet!')
        return
      }

      const provider = new BrowserProvider(window.ethereum)
      const accounts = await provider.send('eth_requestAccounts', [])
      const address = accounts[0]
      
      const network = await provider.getNetwork()
      const chainId = Number(network.chainId)
      
      const balance = await provider.getBalance(address)
      const balanceInEth = (Number(balance) / 1e18).toFixed(4)

      set({
        address,
        isConnected: true,
        provider,
        chainId,
        balance: balanceInEth,
      })

      // Listen for account changes
      window.ethereum.on('accountsChanged', (accounts: string[]) => {
        if (accounts.length === 0) {
          get().disconnectWallet()
        } else {
          set({ address: accounts[0] })
        }
      })

      // Listen for chain changes
      window.ethereum.on('chainChanged', () => {
        window.location.reload()
      })
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    }
  },

  disconnectWallet: () => {
    set({
      address: '',
      isConnected: false,
      provider: null,
      chainId: null,
      balance: '0',
    })
  },

  switchNetwork: async (targetChainId: number) => {
    try {
      if (!window.ethereum) return

      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${targetChainId.toString(16)}` }],
      })
    } catch (error: any) {
      // This error code indicates that the chain has not been added to MetaMask
      if (error.code === 4902) {
        console.error('Please add this network to your wallet')
      } else {
        console.error('Failed to switch network:', error)
      }
    }
  },
}))

// Extend Window interface for TypeScript
declare global {
  interface Window {
    ethereum?: any
  }
}
