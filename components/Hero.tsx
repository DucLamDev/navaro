'use client'

import { Video } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-20 px-4 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="relative z-10">
            {/* Decorative dots */}
            <div className="absolute -left-20 top-0 w-32 h-32 dot-pattern opacity-30"></div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-acumatica-navy mb-6 leading-tight">
              A Cloud ERP system equipped to power your whole business
            </h1>
            
            <p className="text-lg text-gray-700 mb-8">
              Discover how Navaro's intuitive business management system can scale with your small and medium-sized construction business as you grow.
            </p>

            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-6 py-3 border-2 border-acumatica-cyan text-acumatica-cyan rounded-md hover:bg-acumatica-cyan hover:text-white transition-colors">
                <Video size={20} />
                Watch overview
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-acumatica-cyan text-white rounded-md hover:bg-cyan-500 transition-colors">
                Build interactive demo
              </button>
            </div>
          </div>

          {/* Right content - Images */}
          <div className="relative">
            {/* Decorative dots */}
            <div className="absolute -right-20 top-0 w-64 h-64 dot-pattern opacity-30"></div>
            <div className="absolute -bottom-20 right-20 w-64 h-64 dot-pattern opacity-30"></div>

            <div className="relative z-10">
              <Image
                src="https://www.acumatica.com/media/2023/12/construction-desktop.png"
                alt="Navaro Construction Management"
                width={800}
                height={600}
                className="rounded-lg shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
