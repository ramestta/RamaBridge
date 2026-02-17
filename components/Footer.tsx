'use client'

import { Github, Twitter, Send, BookOpen } from 'lucide-react'
import Link from 'next/link'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Product: [
      { name: 'Bridge', href: '/' },
      { name: 'Portfolio', href: '/portfolio' },
      { name: 'Stake', href: '/stake' },
      { name: 'Faucet', href: '/faucet' },
    ],
    Resources: [
      { name: 'Documentation', href: '#' },
      { name: 'API', href: '#' },
      { name: 'Support', href: '#' },
      { name: 'Terms', href: '#' },
    ],
    Community: [
      { name: 'GitHub', href: '#', icon: Github },
      { name: 'Twitter', href: '#', icon: Twitter },
      { name: 'Telegram', href: '#', icon: Send },
      { name: 'Docs', href: '#', icon: BookOpen },
    ],
  }

  return (
    <footer className="glass-strong border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-rama-purple to-rama-blue bg-clip-text text-transparent">
              RamaBridge
            </h3>
            <p className="text-gray-400 text-sm">
              Seamless cross-chain transfers with Plasma and PoS bridge technology.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-rama-purple transition-colors text-sm flex items-center space-x-2"
                    >
                      {'icon' in link && <link.icon className="w-4 h-4" />}
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">
            © {currentYear} RamaBridge. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <Link href="#" className="text-gray-400 hover:text-rama-purple transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-gray-400 hover:text-rama-purple transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
