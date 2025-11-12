'use client'

import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export default function FeaturedCards() {
  const cards = [
    {
      title: 'Navaro 2025 R2: The Future of ERP is Here!',
      description: 'Experience 2025 R2 as we showcase its new features, highlight the latest workflows, and demonstrate how product advancements will deliver lasting value to Navaro users.',
      cta: 'Watch now',
      image: 'https://www.acumatica.com/media/2025/08/2025-r2-710x270-v3.jpg',
    },
    {
      title: 'Outgrown QuickBooks? Scale Smarter with Navaro ERP',
      description: "Elevate your business beyond basic accounting - Eliminate data silos and workarounds. Seamlessly unify accounting, CRM, and operations.",
      cta: 'Compare now',
      image: 'https://www.acumatica.com/media/2025/11/hp-qb-v3-710x270-1.jpg',
    },
    {
      title: 'APEX for Construction: Customize and Price your Navaro Solution',
      description: 'Predictable, uncomplicated pricing and faster implementation. Lower total cost of ownership with combined software, implementation, and support.',
      cta: 'Get pricing',
      image: 'https://www.acumatica.com/media/2025/01/apex-construction-710x270-1.jpg',
    },
  ]

  return (
    <section className="py-16 px-4 bg-white relative overflow-hidden">
      <div className="container mx-auto">
        {/* Decorative dots */}
        <div className="absolute right-0 top-0 w-32 h-32 dot-pattern opacity-20"></div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Card header with image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Card content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-acumatica-navy group-hover:text-acumatica-cyan transition-colors">
                  {card.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-4">
                  {card.description}
                </p>
                <button className="flex items-center gap-2 text-acumatica-cyan font-semibold group-hover:gap-3 transition-all">
                  {card.cta}
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
