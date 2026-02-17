'use client'

import BridgeInterface from '@/components/BridgeInterface'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <div className="container mx-auto px-4 py-12">
        <BridgeInterface />
      </div>
      <Stats />
    </div>
  )
}
