'use client'

import Image from 'next/image'

export default function Customers() {
  const customers = [
    'A Priori Specialty Foods Co.',
    'Venture Engineering',
    'Eastman Music Company',
    'Mid-States Companies',
    'Saddleback Leather',
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
      <div className="container mx-auto">
        {/* Decorative dots */}
        <div className="absolute left-0 bottom-0 w-64 h-64 dot-pattern opacity-20"></div>

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-8 text-acumatica-navy">Our Customers</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Customer list */}
          <div className="space-y-4">
            {customers.map((customer, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg transition-all cursor-pointer ${
                  index === 0 
                    ? 'bg-acumatica-cyan text-white shadow-lg' 
                    : 'bg-white hover:bg-gray-50 shadow-md'
                }`}
              >
                {customer}
              </div>
            ))}
          </div>

          {/* Right - Customer showcase */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://www.acumatica.com/media/2025/08/A-PRIORI-21-700x500-16-9.jpg"
                alt="A Priori Specialty Foods"
                width={784}
                height={441}
                className="object-cover"
              />
              <button className="absolute bottom-6 right-6 bg-acumatica-cyan text-white px-6 py-3 rounded-lg hover:bg-cyan-500 transition-colors shadow-lg">
                View Full Story
              </button>
            </div>

            {/* Info box */}
            <div className="mt-4 bg-white rounded-lg shadow-lg p-6 grid grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-gray-500 mb-1">Company name</div>
                <div className="font-semibold">A Priori Specialty Foods Co.</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Industry</div>
                <div className="font-semibold">Food & Beverage</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Location</div>
                <div className="font-semibold">California, USA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
