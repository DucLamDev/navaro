'use client'

import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export default function IntegrationTools() {
  const integrations = [
    { name: 'Avalara', logo: 'AV' },
    { name: 'BigCommerce', logo: 'BC' },
    { name: 'Smartsheet', logo: 'SS' },
    { name: 'NETSTOCK', logo: 'NS' },
    { name: 'WishList', logo: 'WL' },
    { name: 'Celigo', logo: 'CG' },
    { name: 'PROCORE', logo: 'PC' },
    { name: 'SD', logo: 'SD' },
    { name: 'APS', logo: 'AP' },
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      <div className="container mx-auto">
        {/* Decorative dots */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-96 dot-pattern opacity-20"></div>

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-acumatica-navy">
            Integrate the tools you already use
          </h2>
          <p className="text-lg text-gray-700">
            We play nicely with others. See how Acumatica integrates seamlessly with your existing tech stack.
          </p>
        </div>

        {/* Integration logos grid */}
        <div className="mb-12 max-w-4xl mx-auto">
          <Image
            src="https://www.acumatica.com/media/2025/08/integrations-updated-hp-2025.png"
            alt="Acumatica Integrations"
            width={1200}
            height={400}
            className="object-contain mx-auto"
          />
        </div>

        <div className="text-center">
          <button className="inline-flex items-center gap-2 text-acumatica-cyan font-semibold hover:gap-3 transition-all">
            View Acumatica Marketplace
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
