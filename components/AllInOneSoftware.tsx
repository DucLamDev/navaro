'use client'

import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export default function AllInOneSoftware() {
  const solutions = [
    {
      title: 'Financial Management',
      image: 'https://www.acumatica.com/media/2017/03/finance-mgmt-600x400-1-700x0-c-default.jpg',
    },
    {
      title: 'Construction',
      image: 'https://www.acumatica.com/media/2018/01/Construction-700x0-c-default.png',
    },
    {
      title: 'Distribution',
      image: 'https://www.acumatica.com/media/2017/03/Distribution-Edition-700x0-c-default.jpg',
    },
    {
      title: 'Manufacturing',
      image: 'https://www.acumatica.com/media/2017/03/manufacturing-mgmt-300x200-c-scaled-700x0-c-default.jpg',
    },
    {
      title: 'Professional Services',
      image: 'https://www.acumatica.com/media/2024/10/professional-services-3x2-1-700x0-c-default.jpg',
    },
    {
      title: 'eCommerce',
      image: 'https://www.acumatica.com/media/2017/03/eCommerce-Edition-700x0-c-default.jpg',
    },
  ]

  return (
    <section className="py-16 px-4 bg-white relative overflow-hidden">
      <div className="container mx-auto">
        {/* Decorative dots */}
        <div className="absolute right-0 bottom-0 w-64 h-64 dot-pattern opacity-20"></div>

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-acumatica-navy">
            All-in-one Cloud ERP software
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Best-in-class business and industry-specific solutions that can be easily tailored to 
            meet the needs of your growing company
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer"
            >
              {/* Background with image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={solution.image}
                  alt={solution.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Overlay with title */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <h3 className="text-2xl font-bold text-white p-6 w-full">{solution.title}</h3>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-acumatica-navy bg-opacity-0 group-hover:bg-opacity-90 transition-all flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-center p-6">
                  <ArrowRight size={32} className="mx-auto mb-3" />
                  <p className="font-semibold">Learn More</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-acumatica-cyan text-white px-8 py-3 rounded-lg hover:bg-cyan-500 transition-colors">
            Schedule a Demo
          </button>
        </div>
      </div>
    </section>
  )
}
