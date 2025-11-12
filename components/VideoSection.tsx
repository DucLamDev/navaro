'use client'

import { Play } from 'lucide-react'
import Image from 'next/image'

export default function VideoSection() {
  return (
    <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      <div className="container mx-auto">
        {/* Decorative dots */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-32 h-96 dot-pattern opacity-30"></div>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl max-w-4xl mx-auto">
          {/* Video thumbnail */}
          <div className="relative aspect-video">
            <Image
              src="https://www.acumatica.com/media/2025/08/homepage-video-cover-august-2025.jpg"
              alt="Navaro Video"
              fill
              className="object-cover"
            />

            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 hover:bg-opacity-30 transition-all cursor-pointer group">
              <div className="w-20 h-20 bg-acumatica-cyan rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play size={32} className="text-white fill-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
