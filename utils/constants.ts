// Network configurations
export const NETWORKS = {
  ethereum: {
    id: 'ethereum',
    name: 'Ethereum',
    logo: '⟠',
    chainId: 1,
    rpcUrl: process.env.NEXT_PUBLIC_ETHEREUM_RPC || 'https://eth.llamarpc.com',
    explorerUrl: 'https://etherscan.io',
  },
  ramestta: {
    id: 'ramestta',
    name: 'Ramestta',
    logo: '🔷',
    chainId: 1370,
    rpcUrl: process.env.NEXT_PUBLIC_RAMESTTA_RPC || 'https://rpc.ramestta.com',
    explorerUrl: 'https://ramascan.com',
  },
}

// Supported tokens
export const TOKENS = {
  RAMA: {
    symbol: 'RAMA',
    name: 'Ramestta',
    logo: '🔷',
    decimals: 18,
  },
  ETH: {
    symbol: 'ETH',
    name: 'Ethereum',
    logo: '⟠',
    decimals: 18,
  },
  USDT: {
    symbol: 'USDT',
    name: 'Tether USD',
    logo: '💵',
    decimals: 6,
  },
  USDC: {
    symbol: 'USDC',
    name: 'USD Coin',
    logo: '💰',
    decimals: 6,
  },
}

// Bridge configurations
export const BRIDGE_CONFIG = {
  plasma: {
    minAmount: '0.01',
    maxAmount: '10000',
    estimatedTime: '~3 hours',
    challengePeriod: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
  },
  pos: {
    minAmount: '0.01',
    maxAmount: '10000',
    estimatedTime: '~30 minutes',
    checkpointInterval: 30 * 60 * 1000, // 30 minutes in ms
  },
}

// Contract addresses (placeholder - replace with actual addresses)
export const CONTRACTS = {
  bridgeContract: process.env.NEXT_PUBLIC_BRIDGE_CONTRACT || '0x0000000000000000000000000000000000000000',
  plasmaBridge: process.env.NEXT_PUBLIC_PLASMA_BRIDGE || '0x0000000000000000000000000000000000000000',
  posBridge: process.env.NEXT_PUBLIC_POS_BRIDGE || '0x0000000000000000000000000000000000000000',
}

// Fee calculations
export const FEES = {
  plasma: {
    baseFee: 0.001,
    percentage: 0.001, // 0.1%
  },
  pos: {
    baseFee: 0.003,
    percentage: 0.003, // 0.3%
  },
}
