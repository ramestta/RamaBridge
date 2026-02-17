/**
 * Format a number to display with comma separators
 */
export const formatNumber = (num: number | string, decimals: number = 2): string => {
  const value = typeof num === 'string' ? parseFloat(num) : num
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

/**
 * Format an Ethereum address to shortened version
 */
export const formatAddress = (address: string, chars: number = 4): string => {
  if (!address) return ''
  return `${address.substring(0, chars + 2)}...${address.substring(address.length - chars)}`
}

/**
 * Format timestamp to relative time (e.g., "2 hours ago")
 */
export const formatTimeAgo = (timestamp: number): string => {
  const diff = Date.now() - timestamp
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (days > 0) return `${days}d ago`
  if (hours > 0) return `${hours}h ago`
  if (minutes > 0) return `${minutes}m ago`
  return 'Just now'
}

/**
 * Calculate transaction fee
 */
export const calculateFee = (
  amount: string,
  bridgeType: 'plasma' | 'pos'
): string => {
  const value = parseFloat(amount)
  if (isNaN(value)) return '0'

  const baseFee = bridgeType === 'plasma' ? 0.001 : 0.003
  const percentage = bridgeType === 'plasma' ? 0.001 : 0.003
  const fee = baseFee + value * percentage

  return fee.toFixed(6)
}

/**
 * Validate Ethereum address
 */
export const isValidAddress = (address: string): boolean => {
  return /^0x[a-fA-F0-9]{40}$/.test(address)
}

/**
 * Convert Wei to Ether
 */
export const weiToEther = (wei: string | number): string => {
  const value = typeof wei === 'string' ? BigInt(wei) : BigInt(wei)
  return (Number(value) / 1e18).toFixed(4)
}

/**
 * Convert Ether to Wei
 */
export const etherToWei = (ether: string | number): string => {
  const value = typeof ether === 'string' ? parseFloat(ether) : ether
  return (value * 1e18).toString()
}

/**
 * Truncate text with ellipsis
 */
export const truncate = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text
  return `${text.substring(0, maxLength)}...`
}

/**
 * Copy text to clipboard
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (err) {
    console.error('Failed to copy:', err)
    return false
  }
}
