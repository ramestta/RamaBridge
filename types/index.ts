export interface Network {
  id: string
  name: string
  logo: string
  chainId: number
  rpcUrl: string
  explorerUrl: string
}

export interface Token {
  symbol: string
  name: string
  logo: string
  balance: string
  address?: string
  decimals?: number
}

export interface BridgeTransaction {
  id: string
  type: 'plasma' | 'pos'
  token: string
  amount: string
  fromNetwork: string
  toNetwork: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  timestamp: number
  txHash?: string
  estimatedTime?: string
  fee?: string
}

export interface StakingPlan {
  duration: number
  apy: number
  label: string
}

export interface UserStake {
  amount: string
  apy: number
  duration: number
  daysLeft: number
  earned: string
  startDate?: number
}

export interface WalletConnection {
  address: string
  isConnected: boolean
  chainId: number | null
  balance: string
}
