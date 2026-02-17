'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Wallet, Menu, X, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWalletStore } from '@/store/walletStore'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { address, isConnected, connectWallet, disconnectWallet } = useWalletStore()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = [
    { name: 'Bridge', href: '/' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Transactions', href: '/transactions' },
    { name: 'Stake', href: '/stake' },
    { name: 'Faucet', href: '/faucet' },
  ]

  const formatAddress = (addr: string) => {
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-strong shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <Zap className="w-8 h-8 text-rama-purple group-hover:text-rama-blue transition-colors" />
              <div className="absolute inset-0 blur-xl bg-rama-purple/50 group-hover:bg-rama-blue/50 transition-colors" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-rama-purple to-rama-blue bg-clip-text text-transparent">
              RamaBridge
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Wallet Connection */}
          <div className="flex items-center space-x-4">
            {isConnected ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={disconnectWallet}
                className="hidden md:flex items-center space-x-2 glass-strong px-4 py-2 rounded-lg hover:border-rama-purple/50 transition-all"
              >
                <Wallet className="w-5 h-5" />
                <span>{formatAddress(address)}</span>
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={connectWallet}
                className="hidden md:flex items-center space-x-2 btn-primary"
              >
                <Wallet className="w-5 h-5" />
                <span>Connect Wallet</span>
              </motion.button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg glass hover:glass-strong transition-all"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-strong border-t border-white/10"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all"
                >
                  {item.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  isConnected ? disconnectWallet() : connectWallet()
                  setIsMobileMenuOpen(false)
                }}
                className="w-full flex items-center justify-center space-x-2 btn-primary mt-4"
              >
                <Wallet className="w-5 h-5" />
                <span>{isConnected ? formatAddress(address) : 'Connect Wallet'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
