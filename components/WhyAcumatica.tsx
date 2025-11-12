'use client'

import { Check } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

export default function WhyAcumatica() {
  const [activeTab, setActiveTab] = useState(0)

  const tabs = [
    { name: 'Exceptional usability', id: 0 },
    { name: 'A true Cloud ERP solution', id: 1 },
    { name: 'An award-winning platform', id: 2 },
  ]

  const features = [
    'Easily integrate the tools and systems you already use',
    'Improve efficiency with our intuitive, award-winning UI',
    'Empower collaboration with modern, cross-module workflows',
    'Access your data from any device',
    'Personalize your instance in a low code / no-code environment',
    'Scale users and resources up or down as needed',
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-acumatica-navy">
          Why Navaro Cloud<br />Enterprise Resource Planning (ERP)?
        </h2>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-4 font-semibold transition-colors relative ${
                  activeTab === tab.id
                    ? 'text-acumatica-cyan'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.name}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-acumatica-cyan"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Features list */}
          <div>
            <p className="text-lg text-gray-700 mb-8">
              Navaro was born in the cloud, built to meet the ever-evolving needs 
              of midmarket companies and their customers.
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-acumatica-cyan rounded flex items-center justify-center mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  <p className="text-gray-700">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Dashboard mockup */}
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://cdn.acumatica.com/media/2021/09/acumatica-platform.png"
                alt="Navaro Platform"
                width={600}
                height={500}
                className="object-contain"
              />
            </div>

            {/* Decorative dots */}
            <div className="absolute -right-12 top-1/2 -translate-y-1/2 w-32 h-32 dot-pattern opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
